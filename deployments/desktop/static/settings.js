"use strict";
// The dashboard commits small patches. The panel stages its own edits until Apply.
window.createPaperFlowSettings = function ({
  state, ui, api, envMap, envInfo, currentUser, sourceValues, writeSettings, testProvider,
  restore, escapeHtml: esc, showFeedbackToast, demo
}) {
  const $ = id => document.getElementById(id);
  const { icon } = window.PaperUI;
  const t = (zh, en) => state.locale === "en" ? en : zh;
  const panel = $("settingsPanel");
  const catalog = window.createModelCatalog({api, t, icon, demo});
  const pane = name => panel.querySelector(`[data-pane="${name}"]`);
  const dashboard = $("prefDashboard");
  const wizard = ["guide", "source", "model", "review"];
  const modes = [
    { names: ["轻量速览", "Quick scan"], limit: 10, score: 75, style: "brief" },
    { names: ["日常跟进", "Daily reading"], limit: 30, score: 60, style: "standard" },
    { names: ["深入研究", "Deep research"], limit: 50, score: 50, style: "deep" }
  ];
  const groups = {
    source: "LibraryBig", model: "Cpu", profile: "ContactRound",
    report: "FileText", storage: "HardDrive", advanced: "Settings2"
  };
  const guideKey = "paperflow.desktop.settingsGuide.v1";
  let active = "", step = -1, guideMode, busy = false, undo = null, before = {};
  let lastQuick, savedMessage = "";

  function title(key) {
    return ({
      score: t("常用设置", "Quick settings"), guide: t("阅读模式", "Reading mode"), review: t("确认设置", "Review"),
      report: t("报告与同步", "Reports & sync"), advanced: t("高级设置", "Advanced"),
      decision: t("决策模型", "Decision model"), find: t("搜索设置", "Search settings"),
      help: t("阅读模式说明", "Reading modes"), limit: t("每日推荐上限", "Daily limit")
    })[key] || ui().settings[key];
  }

  const styleLabel = style => ({
    brief: t("简要", "Brief"), standard: t("标准", "Standard"), deep: t("深度", "Deep")
  })[style] || style;
  const fields = {
    limit: "PAPERFLOW_DAILY_LIMIT", score: "PAPERFLOW_RELEVANCE_THRESHOLD",
    style: "PAPERFLOW_REPORT_STYLE", wiki: "PAPERFLOW_WIKI_INGEST", feishu: "PAPERFLOW_WRITE_FEISHU"
  };

  function quickValues() {
    const { advanced = {}, report_preferences: report = {} } = state.settings || {};
    return {
      limit: advanced.daily_limit ?? 30, score: advanced.relevance_threshold ?? 60,
      style: report.style || "standard", wiki: report.wiki_ingest !== false, feishu: !!report.write_feishu
    };
  }

  function modeValues({limit, score, style}) { return {limit, score, style}; }
  function matchMode(values) {
    return modes.findIndex(m => m.limit === values.limit && m.score === values.score && m.style === values.style);
  }

  function modeButtons(values, guide = false) {
    const index = matchMode(values);
    return modes.map((mode, i) => {
      const name = t(...mode.names);
      const desc = t(`<i>每天最多 </i>${mode.limit} 篇 · ${styleLabel(mode.style)}<i>报告</i>`,
        `${mode.limit}<i> / day</i> · ${styleLabel(mode.style)}`);
      const info = t(`最低相关度 ${mode.score}%`, `Minimum relevance ${mode.score}%`);
      return `<button type="button" data-reading="${i}" aria-pressed="${index === i}" title="${info}">
        <span class="pref-mode-title"><span class="pref-radio">${icon("Check")}</span>${name}</span>
        <small>${desc}</small>${guide ? `<small>${info}</small>` : ""}
        <svg class="pref-art" aria-hidden="true" viewBox="0 0 168 130" preserveAspectRatio="xMaxYMid meet">
          <use href="assets/reading-modes.svg#art-${i}"></use>
        </svg>
      </button>`;
    }).join("");
  }

  function selectStyle(style) {
    document.querySelectorAll("[data-pref-mode]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.prefMode === style));
    });
    $("reportHint").textContent = ({
      brief: t("快速了解核心结论", "Focus on key findings"),
      standard: t("涵盖研究问题、方法和结论", "Questions, methods and findings"),
      deep: t("分析技术细节与实验结果", "Technical details and experiments")
    })[style] || "";
  }

  function updateRange(input) {
    const value = Number(input.value);
    const percent = 100 * (value - Number(input.min)) / (Number(input.max) - Number(input.min));
    input.style.setProperty("--fill", percent + "%");
    const output = document.querySelector(`output[for="${input.id}"]`);
    if (output) output.value = input.id === "relevanceThreshold" ? value + "%" : input.value;
  }

  function updateQuick() {
    const q = quickValues();
    if (lastQuick && Object.keys(q).some(key => lastQuick[key] !== q[key])) undo = null;
    lastQuick = q;
    if ($("readingModes").dataset.locale !== state.locale || !$("readingModes").children.length) {
      $("readingModes").innerHTML = modeButtons(q);
      $("readingModes").dataset.locale = state.locale;
    }
    $("readingModes").querySelectorAll("[data-reading]").forEach((button, index) => {
      button.setAttribute("aria-pressed", String(index === matchMode(q)));
    });
    $("customMode").hidden = matchMode(q) !== -1;
    $("limitDisplay").textContent = q.limit;
    $("limitLess").disabled = q.limit <= 1;
    $("limitMore").disabled = q.limit >= 1000;
    $("dailyLimitInput").value = q.limit;
    $("relevanceThreshold").value = q.score;
    $("writeFeishuReports").checked = q.feishu;
    $("wikiIngestSetting").checked = q.wiki;
    selectStyle(q.style);
    updateRange($("relevanceThreshold"));
    status();
  }

  function status() {
    $("undoSetting").hidden = !undo;
    $("prefStatus").textContent = savedMessage || (demo ? t("演示模式", "Demo") : t("自动保存", "Auto-save"));
  }

  function link(key, label, value, target = "") {
    return `<button type="button" class="pref-link" data-section="${key}" data-target="${target}">
      <span class="pref-icon">${icon(groups[key] || "Settings2")}</span>
      <b>${esc(label)}</b><small>${esc(value)}</small>${icon("ChevronRight")}</button>`;
  }

  function updateSections() {
    if (!state.settings) return;
    const env = envMap(state.settings);
    const prefs = state.settings.source_preferences || {};
    const n = ["arxiv", "semantic_scholar", "openreview", "custom_rss"].filter(k =>
      prefs["enable_" + k] ?? (k !== "custom_rss")).length;
    const { wiki, feishu } = quickValues();
    const sync = [wiki && "Wiki", feishu && t("飞书", "Feishu")].filter(Boolean).join(" + ");
    const provider = env.PAPERFLOW_LLM_PROVIDER?.value || "openai";
    const model = env.PAPERFLOW_LLM_MODEL?.value || models[provider]?.[0] || provider;
    const values = {
      source: t(`${n} 个已启用`, `${n} enabled`),
      model: model === "gpt-4o-mini" ? "GPT-4o mini" : model,
      profile: currentUser(), report: sync || t("未开启", "Off"),
      storage: t("本地存储", "Local storage"),
      advanced: t("并发 ", "Concurrency ") + (env.PAPERFLOW_MAX_CONCURRENCY?.value || "5")
    };
    $("prefSections").innerHTML = Object.keys(groups).map(k => link(k, title(k), values[k])).join("");
    $("openDecision").innerHTML = `<b>${title("decision")}</b><small>${$("decisionEnabled").checked ?
      $("decisionProvider").selectedOptions[0].textContent : t("已关闭", "Off")}</small>${icon("ChevronRight")}`;
  }

  const models = {
    openai: ["gpt-4o-mini", "gpt-4o"], anthropic: ["claude-haiku-4-5-20251001", "claude-sonnet-4-5"],
    ollama: ["qwen2.5:7b-instruct", "llama3.2"], mock: ["mock-llm"]
  };
  const embeddings = {
    openai: ["text-embedding-3-small", "text-embedding-3-large"],
    ollama: ["nomic-embed-text"], sentence_transformers: ["BAAI/bge-m3"], hash: ["hash"]
  };

  function picker(key, label, value, options) {
    const custom = value && !options.includes(value);
    const choices = options.map(v => `<option ${v === value ? "selected" : ""}>${esc(v)}</option>`).join("");
    return `<div class="pref-picker">
      <label>${label}<select data-picker="${key}">
        ${choices}<option value="" ${custom ? "selected" : ""}>${t("自定义…", "Custom…")}</option>
      </select></label>
      <input aria-label="${label}" autocomplete="off" spellcheck="false" data-env-key="${key}"
        value="${esc(value || options[0])}" ${custom ? "" : "hidden"} required>
    </div>`;
  }

  function providerChoices(key, value, labels) {
    if (!Object.hasOwn(labels, value)) labels[value] = [value, t("当前配置", "Current")];
    return `<div class="pref-providers">${Object.entries(labels).map(([id, [name, desc]]) =>
      `<label><input type="radio" name="${key}" value="${esc(id)}" ${id === value ? "checked" : ""}>
        <span><b>${esc(name)}</b><small>${desc}</small></span></label>`).join("")}</div>`;
  }

  function field(env, key, label, placeholder = "") {
    const secret = key.endsWith("_KEY");
    const value = secret ? "" : env[key]?.value || "";
    const configured = secret && !!(env[key]?.present || env[key]?.value);
    const editor = `<label>${esc(label)}
      <input data-env-key="${key}" type="${secret ? "password" : "text"}" autocomplete="${secret ? "new-password" : "off"}"
        value="${esc(value)}" placeholder="${esc(configured ? t("留空保留原密钥", "Leave blank to keep") : placeholder)}">
      </label>${configured ? `<label class="pref-clear"><input type="checkbox" data-clear="${key}">${t("移除已保存的密钥", "Remove saved key")}</label>` : ""}`;
    if (!configured) return editor;
    return `<details class="pref-key"><summary>${esc(label)}<small>${t("已配置 · 更换", "Configured · Replace")}</small></summary>${editor}</details>`;
  }

  function drawModels(env) {
    const llm = env.PAPERFLOW_LLM_PROVIDER?.value || "openai";
    const embed = envInfo(env, "PAPERFLOW_EMBED_PROVIDER", "hash", ["PAPERFLOW_EMBEDDING_PROVIDER"]).value;
    const model = env.PAPERFLOW_LLM_MODEL?.value;
    const vector = envInfo(env, "PAPERFLOW_EMBED_MODEL", "", ["PAPERFLOW_EMBEDDING_MODEL"]).value;
    const miner = !/^(false|off|0|no)$/i.test(env.MINERU_PARSE_ENABLED?.value);
    const endpoints = [
      ["openai", "OpenAI", "https://api.openai.com/v1"],
      ["anthropic", "Anthropic", "https://api.anthropic.com"],
      ["ollama", "Ollama", "http://localhost:11434"]
    ];
    $("envSettingsForm").innerHTML = `
      <h3>${t("语言模型", "Language model")}</h3>
      ${providerChoices("PAPERFLOW_LLM_PROVIDER", llm, {
        openai: ["OpenAI", t("云端或兼容接口", "Cloud or compatible")],
        anthropic: ["Anthropic", t("云端服务", "Cloud service")],
        ollama: ["Ollama", t("本地运行", "Local service")],
        mock: ["Mock", t("离线演示", "Offline demo")]
      })}
      <div id="llmChoice">${picker("PAPERFLOW_LLM_MODEL", t("模型名称", "Model name"), model, models[llm] || [model || ""])}</div>
      <small id="modelNotice"></small>
      <details id="embeddingOptions"><summary>${t("向量模型", "Embeddings")}<small id="embedSummary"></small></summary>
        ${providerChoices("PAPERFLOW_EMBED_PROVIDER", embed, {
          openai: ["OpenAI", t("共用 OpenAI 密钥", "Shared OpenAI key")],
          ollama: ["Ollama", t("本地运行", "Local service")],
          sentence_transformers: [t("本地模型", "Local model"), t("首次需下载权重", "Downloads weights")],
          hash: ["Hash", t("离线模拟", "Offline demo")]
        })}
        <div id="embedChoice">${picker("PAPERFLOW_EMBED_MODEL", t("向量模型名称", "Embedding model"), vector, embeddings[embed] || [vector || ""])}</div>
      </details>
      ${endpoints.map(([id,name,url]) => `<div data-endpoint="${id}">
          ${id === "ollama" ? "" : field(env, id.toUpperCase()+"_API_KEY", name+" API Key")}
          <details id="${id}Endpoint"><summary>${name} · ${t("自定义接口", "Endpoint")}</summary>
            ${field(env, id.toUpperCase()+"_BASE_URL", "Base URL", url)}
          </details>
        </div>`).join("")}
      <details id="minerOptions"><summary>PDF ${t("解析", "parsing")} · MinerU</summary>
        <label class="pref-row"><span>${t("使用 MinerU 解析 PDF", "Parse PDFs with MinerU")}</span>
          <input class="pref-switch" type="checkbox" role="switch" data-env-key="MINERU_PARSE_ENABLED" ${miner ? "checked" : ""}></label>
        <div id="minerFields">
          <small>${t("配置密钥后，解析时会把 PDF 发送至该服务。", "With a key configured, parsing sends PDFs to this service.")}</small>
          ${field(env, "MINERU_API_KEY", "MinerU API Key")}
          ${picker("MINERU_MODEL_VERSION", t("解析模型", "Parser"), env.MINERU_MODEL_VERSION?.value, ["vlm","pipeline"])}
          <details><summary>${t("接口与超时", "Endpoint and timeout")}</summary>
            ${field(env, "MINERU_API_BASE_URL", "Base URL", "https://mineru.net")}
            ${picker("MINERU_PARSE_TIMEOUT", t("解析超时（秒）", "Timeout (seconds)"), env.MINERU_PARSE_TIMEOUT?.value, ["300","60","120","600"])}
          </details>
        </div>
      </details>`;
    const saved = env.PAPERFLOW_FALLBACK_LLM_MODEL?.value;
    const fallback = saved === "GPT-4o" ? "gpt-4o" : saved;
    $("fallbackOptions").innerHTML = picker("PAPERFLOW_FALLBACK_LLM_MODEL", ui().settings.fallbackModel,
      fallback || "__none__", ["__none__", ...models.openai]);
    $("fallbackOptions").querySelector("option").textContent = t("不启用", "Disabled");
    const timeout = Number(env.READING_REPORT_LLM_TIMEOUT?.value) || 300;
    const seconds = [...new Set([60, 120, 180, 300, 600, 900, timeout])].sort((a,b) => a-b);
    $("readingTimeout").replaceChildren(...seconds.map(n => new Option(
      n + t(" 秒", " s") + (n === 300 ? t("（默认）", " (default)") : ""), n, false, n === timeout
    )));
    $("providerTestOutput").textContent = "";
    $("embeddingOptions").addEventListener("toggle", () => {
      if (active === "model" && $("embeddingOptions").open)
        catalog.connect("embedChoice", provider("PAPERFLOW_EMBED_PROVIDER"));
    });
    modelVisibility();
  }

  const provider = key => panel.querySelector(`input[name="${key}"]:checked`).value;
  function modelVisibility() {
    const llm = provider("PAPERFLOW_LLM_PROVIDER");
    const embed = provider("PAPERFLOW_EMBED_PROVIDER");
    $("llmChoice").hidden = llm === "mock";
    $("embedChoice").hidden = embed === "hash";
    $("embedSummary").textContent = embed;
    $("modelNotice").textContent = llm === "mock" && embed === "openai"
      ? t("向量检索仍使用 OpenAI。若需完全离线，请另选本地向量模型。", "Embeddings still use OpenAI. Select local embeddings for offline use.")
      : "";
    $("minerFields").hidden = !panel.querySelector('[data-env-key="MINERU_PARSE_ENABLED"]').checked;
    panel.querySelectorAll("[data-endpoint]").forEach(el => {
      el.hidden = ![llm, embed].includes(el.dataset.endpoint);
    });
  }

  function categories(selected) {
    const names = {
      "cs.AI":"人工智能", "cs.CL":"自然语言处理", "cs.CV":"计算机视觉", "cs.IR":"信息检索",
      "cs.LG":"机器学习", "cs.RO":"机器人", "cs.SE":"软件工程", "stat.ML":"统计学习",
      "cs.MA":"多智能体", "cs.NE":"神经与进化计算", "cs.DB":"数据库", "cs.HC":"人机交互",
      "cs.SY":"系统与控制", "math.NA":"数值分析", "math.OC":"优化与控制",
      "q-bio.BM":"生物分子", "q-bio.GN":"基因组学", "cs.CR":"密码与安全", "cs.DC":"分布式计算", "cs.MM":"多媒体"
    };
    const options = new Map((state.sourceOptions?.arxiv_categories || []).map(item => [item.id, item.label || item.id]));
    for (const id of selected) if (!options.has(id)) options.set(id, id);
    $("settingArxivCategories").innerHTML = [...options].map(([id, label]) =>
      `<label title="${esc(label)}"><input type="checkbox" value="${esc(id)}" ${selected.includes(id) ? "checked" : ""}>
        <span>${esc(t(names[id] || id, id))}</span></label>`).join("");
  }

  function visibility() {
    $("defaultCategories").hidden = !$("settingEnableArxiv").checked;
    $("defaultConferences").hidden = !$("settingEnableOpenReview").checked;
    $("rssSettings").hidden = !$("settingEnableCustomRss").checked;
    $("proxyField").hidden = !$("proxyEnabled").checked;
    const n = $("settingConferenceList").querySelectorAll("input:checked").length;
    $("conferenceCount").textContent = t(`已选 ${n} 个`, `${n} selected`);
  }

  function render(env) {
    $("sourceUrlInput").value = "";
    $("maxConcurrencyInput").value = env.PAPERFLOW_MAX_CONCURRENCY?.value || 5;
    $("proxyEnabled").checked = !!$("proxyInput").value;
    drawModels(env);
    visibility();
    updateQuick();
    updateSections();
    panel.querySelectorAll('input[type="range"]').forEach(updateRange);
    before = Object.fromEntries(["model", "source", "storage", "advanced", "report"].map(k => [k, read(k, true)]));
  }

  function read(key, baseline = false) {
    const result = key === "source" ? sourceValues() : {};
    const section = pane(key);
    for (const input of section.querySelectorAll("[data-env-key]")) {
      const name = input.dataset.envKey;
      if (!baseline && (input.disabled || input.closest("[data-endpoint][hidden], #minerFields[hidden]"))) continue;
      const value = input.type === "checkbox" ? String(input.checked) : input.value.trim();
      if (input.type === "password" && input.closest("#envSettingsForm") && !value) {
        const clear = section.querySelector(`[data-clear="${name}"]`);
        if (clear && !clear.checked) continue;
      }
      if (value !== "***") result[name] = name === "PAPERFLOW_FALLBACK_LLM_MODEL" && value === "__none__" ? "" : value;
    }
    if (key === "model") {
      result.PAPERFLOW_LLM_PROVIDER = provider("PAPERFLOW_LLM_PROVIDER");
      result.PAPERFLOW_EMBED_PROVIDER = provider("PAPERFLOW_EMBED_PROVIDER");
    }
    if (key === "report") {
      result[fields.style] = document.querySelector('[data-pref-mode][aria-pressed="true"]')?.dataset.prefMode || quickValues().style;
      result[fields.wiki] = String($("wikiIngestSetting").checked);
      result[fields.feishu] = String($("writeFeishuReports").checked);
      result.PAPERFLOW_READING_NOTES_GIT_LLM_REVIEW = String($("notesGitLlmReviewSetting").checked);
    }
    if (key === "advanced") {
      result.PAPERFLOW_MAX_CONCURRENCY = $("maxConcurrencyInput").value;
      result.HTTP_PROXY = result.HTTPS_PROXY = $("proxyEnabled").checked ? $("proxyInput").value.trim() : "";
    }
    return result;
  }

  function changes(key) {
    const values = read(key);
    // A newly revealed field may already have a server value. Never write a
    // default just because a user opened a hidden group.
    return Object.fromEntries(Object.entries(values).filter(([name, value]) =>
      value !== before[key][name]));
  }

  function validate(key) {
    const patch = changes(key);
    if (Object.values(patch).some(v => /[\n\r\0]/.test(v))) throw new Error(t("配置值不能包含换行符。", "Use single-line values."));
    if (key === "source") {
      if ($("sourceUrlInput").value.trim() && $("settingEnableCustomRss").checked)
        throw new Error(t("请先添加订阅地址，或清空输入。", "Add the RSS URL first, or clear the input."));
      const values = read(key);
      if ($("settingEnableCustomRss").checked && values.PAPERFLOW_CUSTOM_RSS_URLS === "[]")
        throw new Error(t("请添加 RSS 地址或关闭自定义 RSS。", "Add a feed or turn off custom RSS."));
      if ($("settingEnableArxiv").checked && values.PAPERFLOW_DEFAULT_ARXIV_CATEGORIES === "[]")
        throw new Error(t("请至少选择一个分类或关闭 arXiv。", "Choose a category or turn off arXiv."));
    }
    if (key === "model" || key === "advanced") {
      const values = read(key);
      if (key === "advanced" && !$("fallbackOptions").querySelector("input[data-env-key]").value.trim())
        throw new Error(t("请填写模型名称，或选择不启用。", "Enter a model ID or disable fallback."));
      for (const name of ["PAPERFLOW_LLM_MODEL","PAPERFLOW_EMBED_MODEL","MINERU_MODEL_VERSION"]) {
        if (values[name] === "") throw new Error(t("请选择模型或填写自定义名称。", "Choose a model or enter a custom name."));
      }
      if ("MINERU_PARSE_TIMEOUT" in patch && !/^[1-9]\d*$/.test(patch.MINERU_PARSE_TIMEOUT))
        throw new Error(t("解析超时应为正整数。", "Enter a positive integer for the timeout."));
      if (key === "advanced" && $("proxyEnabled").checked && !values.HTTP_PROXY)
        throw new Error(t("请输入代理地址或关闭代理。", "Enter a proxy URL or disable the proxy."));
      const env = envMap(state.settings);
      for (const prefix of ["OPENAI","ANTHROPIC","MINERU_API","OLLAMA"]) {
        const name = prefix + "_BASE_URL";
        const secret = prefix === "MINERU_API" ? "MINERU_API_KEY" : prefix + "_API_KEY";
        if (!(name in patch)) continue;
        if (patch[name] && !/^https?:\/\/[^\s/]+/i.test(patch[name]))
          throw new Error(t("服务地址应以 http:// 或 https:// 开头。", "Use an HTTP or HTTPS service URL."));
        if ((env[secret]?.present || env[secret]?.value) && !(secret in patch))
          throw new Error(t("更改服务地址时，请重新输入或移除原密钥。", "Re-enter or remove the saved key when changing endpoints."));
      }
    }
    return patch;
  }

  function quickPatch(values) {
    const current = quickValues();
    return Object.fromEntries(Object.entries(values).filter(([k, v]) => current[k] !== v)
      .map(([k, v]) => [fields[k], String(v)]));
  }

  async function perform(action) {
    if (busy) return;
    const editing = panel.open;
    busy = true;
    $("prefMessage").textContent = "";
    dashboard.inert = true;
    $("findSetting").disabled = true;
    if (editing) {
      panel.setAttribute("aria-busy", "true");
      $("prefBody").inert = true;
      panel.querySelector(".pref-footer").inert = true;
    }
    try {
      await action();
    } catch (error) {
      status();
      if (panel.open) $("prefMessage").textContent = error.message;
      else {
        updateQuick();
        showFeedbackToast("error", ui().common.operationFailed, error.message);
      }
    } finally {
      busy = false;
      dashboard.inert = false;
      $("findSetting").disabled = false;
      $("prefBody").inert = false;
      panel.querySelector(".pref-footer").inert = false;
      panel.removeAttribute("aria-busy");
    }
  }

  async function commit(patch, allowUndo = false) {
    const current = quickValues();
    const previous = Object.fromEntries(Object.entries(fields)
      .filter(([, name]) => Object.hasOwn(patch, name)).map(([k, name]) => [name, String(current[k])]));
    if (Object.keys(patch).length) {
      $("prefStatus").textContent = t("保存中…", "Saving…");
      await writeSettings(patch);
      undo = allowUndo && Object.keys(previous).length ? previous : null;
      savedMessage = demo ? t("仅演示，未写入配置", "Demo only") : t("已保存", "Saved");
      status();
    }
    if (panel.open) {
      if (!Object.keys(patch).length) restore();
      close();
    }
  }

  async function save() {
    await perform(async () => {
      if (active === "limit") {
        if (!$("dailyLimitInput").checkValidity()) throw new Error(t("请输入 1 至 1000 的整数。", "Enter an integer from 1 to 1000."));
        await commit(quickPatch({ limit: Number($("dailyLimitInput").value) }), true);
      } else if (step === 3) {
        await commit({...quickPatch(guideMode), ...validate("source"), ...validate("model")});
      } else {
        const patch = validate(active);
        await commit(patch, active === "report" && !("PAPERFLOW_READING_NOTES_GIT_LLM_REVIEW" in patch));
      }
    });
  }

  function test(kind) {
    if (Object.keys(changes("model")).length) {
      $("prefMessage").textContent = t("请先保存模型设置，再重新打开面板测试。", "Save your changes and reopen this panel before testing.");
      return;
    }
    $("providerTestOutput").textContent = t("测试中…", "Testing…");
    perform(async () => {
      try { await testProvider(kind); }
      catch (error) { $("providerTestOutput").textContent = ""; throw error; }
    });
  }

  function close(cancel = false) {
    if (cancel && busy) return;
    if (active === "report") $("quickReports").append($("reportOptions"));
    catalog.clear();
    panel.close();
    if (cancel) restore();
    panel.querySelectorAll("details[open]").forEach(el => { if (el.id !== "decisionEndpoint") el.open = false; });
    active = "";
    step = -1;
    guideMode = null;
  }

  function show(name, target = "") {
    active = name;
    const guiding = step >= 0;
    $("prefTitle").textContent = title(name);
    $("prefMessage").textContent = "";
    panel.dataset.show = name;
    panel.classList.toggle("pref-compact", ["limit","find","help"].includes(name));
    panel.classList.toggle("pref-guided", guiding);
    panel.querySelectorAll("[data-pane]").forEach(el => el.hidden = el.dataset.pane !== name);
    if (name === "report") $("reportDetail").append($("reportOptions"));
    $("guideProgress").hidden = !guiding;
    $("guideBack").hidden = step <= 0;
    $("guideNext").hidden = !guiding;
    const specific = {profile:"saveProfileBtn", advanced:"saveAdvancedSettingsBtn", storage:"saveStorageSettingsBtn", decision:"saveDecisionBtn"};
    const submit = guiding || ["help","find"].includes(name) ? null : specific[name] || "saveSettingsBtn";
    panel.querySelectorAll(".pref-footer [id^='save']").forEach(b => b.hidden = b.id !== submit);
    panel.querySelector(".pref-footer").hidden = ["find", "help"].includes(name);
    if (guiding) {
      $("guideProgress").innerHTML = wizard.map((k,i) => `<span class="${i <= step ? "reached" : ""}">${i+1} · ${title(k)}</span>`).join("");
      $("guideNext").textContent = step === 3 ? t("确认并保存", "Apply settings") : t("下一步", "Next");
      if (name === "guide") drawGuide();
      if (name === "review") {
        const selected = matchMode(guideMode);
        const sources = Array.from(panel.querySelectorAll(".source-settings input:checked"), input =>
          input.parentElement.querySelector("strong").textContent);
        const model = read("model");
        const summary = [
          [title("guide"), selected < 0 ? t("自定义","Custom") : t(...modes[selected].names)],
          [title("limit"), guideMode.limit],
          [t("最低相关度","Minimum relevance"), guideMode.score + "%"],
          [t("报告深度","Report depth"), styleLabel(guideMode.style)],
          [title("source"), sources.join(", ") || t("未启用","None")],
          [title("model"), model.PAPERFLOW_LLM_PROVIDER + " · " + model.PAPERFLOW_LLM_MODEL],
          [t("向量模型","Embeddings"), model.PAPERFLOW_EMBED_PROVIDER + " · " + model.PAPERFLOW_EMBED_MODEL]
        ];
        $("guideReview").innerHTML = summary.map(([k,v]) => `<div class="pref-row"><b>${k}</b><span>${esc(String(v))}</span></div>`).join("")
          + `<p>${t("仅保存改动的选项。取消将放弃本次向导中的修改。", "Only changes will be saved. Cancel discards the draft.")}</p>`;
      }
    }
    if (name === "limit") {
      $("limitChoices").innerHTML = [10,20,30,50,100].map(n =>
        `<button type="button" data-limit="${n}" aria-pressed="${quickValues().limit === n}">${n}</button>`).join("");
    }
    if (name === "find") { $("prefQuery").value = ""; search(""); }
    if (name === "model") {
      catalog.connect("llmChoice", provider("PAPERFLOW_LLM_PROVIDER"));
      if ($("embeddingOptions").open) catalog.connect("embedChoice", provider("PAPERFLOW_EMBED_PROVIDER"));
    }
    if (name === "advanced") catalog.connect("fallbackOptions", "openai");
    if (!panel.open) panel.showModal();
    $("prefBody").scrollTop = 0;
    // Move focus out of the previous pane immediately. A hidden search field
    // can otherwise consume Escape or leave the mobile keyboard open.
    if (name === "find") $("prefQuery").focus();
    else panel.querySelector(".pref-dialog-head button").focus({preventScroll:true});
    if (target) {
      if (target === "defaultCategories" && $(target).hidden) target = "settingEnableArxiv";
      if (target === "defaultConferences" && $(target).hidden) target = "settingEnableOpenReview";
      const el = $(target);
      if (el?.tagName === "DETAILS") el.open = true;
      if (el) {
        el.scrollIntoView({block:"nearest"});
        el.animate([{background:"var(--blue-soft)"},{background:"transparent"}], 1500);
      }
    }
  }

  function drawGuide() {
    $("guideModes").innerHTML = (matchMode(guideMode) < 0 ?
      `<p>${t("保留当前自定义偏好，或选择预设。","Keep current preferences or choose a preset.")}</p>` : "") +
      modeButtons(guideMode, true);
  }

  function beginGuide() {
    step = 0;
    guideMode = modeValues(quickValues());
    show(wizard[step]);
    try { localStorage.setItem(guideKey, "seen"); } catch { /* optional hint */ }
    $("setupGuide").classList.remove("pref-new");
  }

  function search(query) {
    const shortcuts = [
      ["limit", "", title("limit"), "推荐 数量 篇数 daily limit"],
      ["score", "relevanceThreshold", t("最低相关度", "Minimum relevance"), "相关性 阈值 筛选 score relevance"],
      ["report","styleRow",t("报告深度","Report depth"),"阅读 精读 style"],
      ["report","wikiIngestSetting",t("Wiki 自动归档","Wiki auto-archive"),"知识库"],
      ["report","writeFeishuReports",t("同步到飞书","Sync to Feishu"),"批量 PDF"],
      ["source","defaultCategories","arXiv","分类 学科"],
      ["source","defaultConferences",t("会议源","Conferences"),"OpenReview ICLR NeurIPS"],
      ["source","settingEnableCustomRss",ui().settings.customRss,"URL 订阅"],
      ["source","settingEnableSemanticScholar","Semantic Scholar","访问 授权 token"],
      ["model","llmChoice",title("model"),"语言 LLM API Key GPT Anthropic Ollama OpenAI 接口 Base URL"],
      ["model","embeddingOptions",t("向量模型","Embeddings"),"检索 embedding"],
      ["model","minerOptions",t("PDF 解析","PDF parsing"),"MinerU"],
      ["profile","profileInfoGrid", title("profile"),"用户 方向 关键词 Google Scholar"],
      ["storage","settingsList",title("storage"),"路径 目录 export zip markdown"],
      ["storage","gitSettings",t("笔记仓库","Notes repository"),"GitHub 分支"],
      ["advanced","proxySettings",t("网络代理","Network proxy"),"HTTP Proxy"],
      ["advanced","maxConcurrencyInput",t("并发请求","Concurrency"),"性能"],
      ["advanced","readingTimeout",t("精读模型超时","Reading timeout"),"等待 时长 时间 300"],
      ["advanced","fallbackOptions",t("备用模型","Fallback model"),"LLM"],
      ["decision","",title("decision"),"Clef 置信度 精排"]
    ];
    const q = query.trim().toLowerCase();
    const results = shortcuts.filter(([k,id,label,hints]) =>
      [title(k), label, hints].join(" ").toLowerCase().includes(q));
    $("prefMatches").innerHTML = results.map(([key,target,label]) =>
      link(key, label, title(key) === label ? "" : title(key), target)).join("") ||
      `<p>${t("没有找到匹配的设置。","No matching settings.")}</p>`;
  }

  function localize() {
    for (const el of document.querySelectorAll("#prefDashboard [data-en], #findSetting [data-en], #settingsPanel [data-en]")) {
      el.dataset.zh ??= el.textContent;
      el.textContent = t(el.dataset.zh, el.dataset.en);
    }
    const labels = {
      limitLess:t("减少篇数","Decrease limit"), limitMore:t("增加篇数","Increase limit"),
      modeHelp:title("help"), findSetting:title("find"), maxConcurrencyInput:ui().settings.concurrency
    };
    for (const [key,label] of Object.entries(labels)) $(key).setAttribute("aria-label",label);
    panel.querySelector(".pref-dialog-head button").setAttribute("aria-label",t("关闭","Close"));
    $("prefQuery").placeholder = t("搜索模型、来源、Wiki…", "Search models, sources, Wiki…");
    $("prefQuery").setAttribute("aria-label",title("find"));
    $("modeInfo").innerHTML = `<p>${t("切换模式会同时调整每日上限、最低相关度和报告深度。来源与同步保持不变。",
      "Modes change the daily limit, minimum relevance and report depth. Sources and sync are unchanged.")}</p>` +
      modes.map(m => `<div class="pref-row"><b>${t(...m.names)}</b><span>${m.limit} · ${m.score}% · ${styleLabel(m.style)}</span></div>`).join("");
    savedMessage = "";
    if (state.settings) restore();
  }

  function applyQuick(values) {
    const patch = quickPatch(values);
    if (Object.keys(patch).length) perform(() => commit(patch, true));
  }

  $("readingModes").addEventListener("click", e => {
    const b = e.target.closest("[data-reading]");
    if (b) applyQuick(modeValues(modes[b.dataset.reading]));
  });
  $("limitLess").onclick = () => applyQuick({limit: quickValues().limit - 1});
  $("limitMore").onclick = () => applyQuick({limit: quickValues().limit + 1});
  $("limitChoose").onclick = () => show("limit");
  $("limitChoices").onclick = e => {
    const b = e.target.closest("[data-limit]");
    if (!b) return;
    $("dailyLimitInput").value = b.dataset.limit;
    $("dailyLimitInput").dispatchEvent(new Event("input"));
  };
  $("dailyLimitInput").oninput = () => {
    panel.querySelectorAll("[data-limit]").forEach(b =>
      b.setAttribute("aria-pressed", String(b.dataset.limit === $("dailyLimitInput").value)));
  };
  $("dailyLimitInput").onkeydown = e => { if (e.key === "Enter") save(); };
  $("relevanceThreshold").oninput = e => updateRange(e.target);
  $("relevanceThreshold").onchange = e => applyQuick({score: Number(e.target.value)});
  $("reportOptions").onclick = e => {
    const button = e.target.closest("[data-pref-mode]");
    if (!button) return;
    const style = button.dataset.prefMode;
    if (active === "report") selectStyle(style);
    else applyQuick({style});
  };
  $("reportOptions").onchange = e => {
    const feishu = e.target.id === "writeFeishuReports";
    if (feishu && e.target.checked && !confirm(t(
      "开启后，单篇精读、批量报告和 PDF 精读都会写入已配置的飞书空间。确认开启？",
      "Send individual, batch and PDF reports to the configured Feishu workspace?"))) {
      e.target.checked = false;
      return;
    }
    if (active !== "report") applyQuick({[feishu ? "feishu" : "wiki"]: e.target.checked});
  };
  $("undoSetting").onclick = () => { if (undo) perform(() => commit(undo)); };
  $("resetQuick").onclick = () => {
    if (confirm(t("恢复为每日 30 篇、最低相关度 60%、标准报告，开启 Wiki 归档并关闭飞书同步？其他设置不变。",
      "Reset to 30 papers, 60% relevance and standard reports, enable Wiki and disable Feishu? Other settings are unchanged.")))
      applyQuick({...modeValues(modes[1]), wiki:true, feishu:false});
  };

  $("findSetting").disabled = true;
  $("findSetting").onclick = () => show("find");
  $("modeHelp").onclick = () => show("help");
  $("prefQuery").oninput = e => search(e.target.value);
  $("prefQuery").onkeydown = e => {
    if (!e.isComposing && e.key === "Enter") {
      e.preventDefault();
      $("prefMatches").querySelector("button")?.click();
    }
  };
  document.addEventListener("keydown", e => {
    if (state.currentView !== "settings" || panel.open || dashboard.inert || e.altKey || e.ctrlKey || e.metaKey ||
        e.target.closest("input, textarea, select, [contenteditable]")) return;
    if (e.key === "/") { e.preventDefault(); show("find"); }
  });

  function chooseSection(e) {
    const button = e.target.closest("[data-section]");
    if (!button) return;
    if (button.dataset.section === "profile" && !state.currentProfile) {
      showFeedbackToast("warning", t("画像尚未加载，请刷新用户。", "Profile not loaded. Refresh users."));
      return;
    }
    if (button.dataset.section === "score") {
      close();
      $("relevanceThreshold").focus();
      $("scoreRow").scrollIntoView({block:"center"});
      return;
    }
    show(button.dataset.section, button.dataset.target);
  }
  $("prefSections").onclick = $("prefMatches").onclick = chooseSection;
  $("openDecision").onclick = () => {
    if (Object.keys(changes("advanced")).length) {
      $("prefMessage").textContent = t("请先保存或取消当前高级设置。", "Save or cancel advanced changes first.");
      return;
    }
    show("decision");
  };
  panel.oncancel = e => { e.preventDefault(); close(true); };
  panel.addEventListener("click", e => {
    if (e.target.closest("[data-close-pref]")) close(true);
    if (e.target === panel) {
      const r = panel.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close(true);
    }
  });
  panel.addEventListener("input", e => {
    $("prefMessage").textContent = "";
    if (e.target.type === "range") updateRange(e.target);
    const profile = e.target.closest("details.profile-info-item");
    if (profile) profile.querySelector("summary small").textContent = e.target.value || t("添加","Add");
    if (e.target.closest("#envSettingsForm")) {
      $("providerTestOutput").textContent = "";
      if (!e.target.dataset.clear) catalog.changed(e.target);
    }
  });
  panel.addEventListener("change", e => {
    const input = e.target;
    if (input.dataset.picker) {
      const custom = input.closest(".pref-picker").querySelector("input");
      custom.hidden = !!input.value;
      custom.value = input.value;
      if (!custom.hidden) custom.focus();
    }
    if (input.dataset.clear) {
      const key = panel.querySelector(`[data-env-key="${input.dataset.clear}"]`);
      key.value = "";
      key.readOnly = input.checked;
      catalog.changed(input);
    }
    if (input.name === "PAPERFLOW_LLM_PROVIDER" || input.name === "PAPERFLOW_EMBED_PROVIDER") {
      const llm = input.name === "PAPERFLOW_LLM_PROVIDER";
      const key = llm ? "PAPERFLOW_LLM_MODEL" : "PAPERFLOW_EMBED_MODEL";
      const options = (llm ? models : embeddings)[input.value] || [""];
      const old = before.model[input.name] === input.value ? before.model[key] : options[0];
      $(llm ? "llmChoice" : "embedChoice").innerHTML =
        picker(key, llm ? t("模型名称","Model name") : t("向量模型名称","Embedding model"), old, options);
      catalog.connect(llm ? "llmChoice" : "embedChoice", input.value);
    }
    if (input.closest("#envSettingsForm")) modelVisibility();
    visibility();
  });

  $("setupGuide").onclick = beginGuide;
  $("guideModes").onclick = e => {
    const b = e.target.closest("[data-reading]");
    if (b) { guideMode = modeValues(modes[b.dataset.reading]); drawGuide(); }
  };
  $("guideNext").onclick = () => {
    if (step === 3) return save();
    try {
      if (step > 0) validate(active);
      show(wizard[++step]);
    } catch (error) { $("prefMessage").textContent = error.message; }
  };
  $("guideBack").onclick = () => show(wizard[--step]);

  function offerGuide() {
    if (demo || state.currentView !== "settings" || panel.open || !state.settings) return;
    try {
      if (localStorage.getItem(guideKey)) return;
      localStorage.setItem(guideKey, "seen");
      const env = envMap(state.settings);
      if (!["PAPERFLOW_LLM_PROVIDER","OPENAI_API_KEY","ANTHROPIC_API_KEY","PAPERFLOW_DAILY_LIMIT"]
        .some(k => env[k]?.present)) beginGuide();
      else $("setupGuide").classList.add("pref-new");
    } catch { /* the manual entry is always available */ }
  }

  // Match the demo API's in-memory lifetime. Do not store key material.
  function demoSave(values) {
    const data = structuredClone(state.settings);
    const env = data.editable_env;
    const sources = data.source_preferences ||= {};
    const advanced = data.advanced ||= {};
    const report = data.report_preferences ||= {};
    const listKeys = {DEFAULT_ARXIV_CATEGORIES:"arxiv_categories",DEFAULT_CONFERENCES:"conferences",CUSTOM_RSS_URLS:"custom_rss_urls"};
    for (const [name,value] of Object.entries(values)) {
      if (value === "***") continue;
      const masked = /KEY|TOKEN|SECRET/.test(name);
      env[name] = { value: masked && value ? "***" : value, present:!!value, masked };
      const field = name.replace(/^PAPERFLOW_/, "");
      if (Object.hasOwn(listKeys,field)) sources[listKeys[field]] = value === "[]" ? [] : value.split(",");
      if (field.startsWith("ENABLE_")) sources[field.toLowerCase()] = value === "true";
      if (field === "CONFERENCE_ACCESS_MODE") sources.conference_access_mode = value;
      if (field === "REPORT_STYLE") report.style = value;
      if (["WIKI_INGEST","WRITE_FEISHU"].includes(field)) report[field.toLowerCase()] = value === "true";
      if (["DAILY_LIMIT","RELEVANCE_THRESHOLD"].includes(field)) advanced[field.toLowerCase()] = Number(value);
      if (field === "HTTP_PROXY") advanced.http_proxy = value;
      if (field === "NOTES_ROOT_DIR") data.paths.notes_root_dir = value;
      if (field === "READING_NOTES_GIT_LLM_REVIEW") data.paths.reading_notes_git_llm_review = value === "true";
      if (["READING_NOTES_GIT_BRANCH","READING_NOTES_GIT_REMOTE"].includes(field)) data.paths[field.toLowerCase()] = value;
    }
    return data;
  }

  return {
    render, localize, categories, updateSections, close, save, test, perform, demoSave, offerGuide,
    decisionSaved() { undo = null; status(); },
    get busy() { return busy; }
  };
};
