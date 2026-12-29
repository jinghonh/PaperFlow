"use strict";
// One provider request per open panel. Keep the selected ID and editable
// custom field independent of catalog availability and response order.
window.createModelCatalog = function ({ api, t, icon, demo }) {
  const requests = new Map();
  const supported = new Set(["openai", "anthropic", "ollama"]);
  const form = document.getElementById("envSettingsForm");
  const $ = id => document.getElementById(id);

  function message(code) {
    return ({
      missing_key: t("填写密钥后可刷新列表", "Enter a key, then refresh"),
      unauthorized: t("密钥无效或没有查看模型的权限", "Key rejected or missing permission to list models"),
      rate_limited: t("请求过于频繁，请稍后重试", "Rate limited. Try again later."),
      bad_endpoint: t("接口地址不正确或不支持列出模型", "Check the endpoint or its model list support"),
      endpoint_changed: t("请先保存新地址，再打开面板获取列表", "Save the new URL and reopen to load models"),
      timeout: t("获取超时，请重试", "Timed out. Try again."),
      empty: t("服务未返回可用模型", "The provider returned no models"),
      invalid_response: t("无法识别服务返回的列表", "Unrecognized catalog format"),
      draft_key: t("刷新可试用新密钥，不会保存", "Refresh to use the new key without saving"),
      removing: t("已选择移除密钥", "Key marked for removal")
    })[code] || t("无法获取列表，请检查服务和网络", "Could not load models. Check the service and network.");
  }

  // Most catalogs do not describe capabilities. Rank by name, keeping
  // unfamiliar IDs available for compatible gateways with custom names.
  function likely(id, embedding) {
    const vector = /embed|(?:^|[/:_-])(?:bge|e5|gte|minilm|all-minilm|mxbai|nomic|multilingual-e5)(?:[/:_-]|$)/i.test(id);
    return embedding ? vector : !vector && !/whisper|transcri|tts|image|dall-e|moderation|rerank|audio|realtime|sora/i.test(id);
  }

  function mount(container) {
    const select = container.querySelector("select");
    const input = container.querySelector("input[data-env-key]");
    const fallback = container.id === "fallbackOptions";
    const initial = Array.from(select.options, opt => opt.value).filter(v => v && v !== "__none__");
    const embedding = container.id === "embedChoice";
    const bar = document.createElement("div");
    bar.className = "catalog-tools";
    bar.innerHTML = `
      <span role="status"></span>
      <button type="button" data-filter hidden aria-expanded="false">${icon("Search")}${t("筛选","Filter")}</button>
      <button type="button" data-refresh>${icon("RefreshCw")}${t("刷新","Refresh")}</button>`;
    const search = document.createElement("input");
    search.type = "search";
    search.hidden = true;
    search.className = "catalog-filter";
    search.placeholder = t("按模型名称筛选…", "Filter by model name…");
    search.setAttribute("aria-label", search.placeholder);
    search.autocomplete = "off";
    container.prepend(bar, search);
    const filter = bar.querySelector("[data-filter]");
    const refresh = bar.querySelector("[data-refresh]");
    const status = bar.querySelector("[role=status]");
    let ids = [], manual = false, info = "";
    input.addEventListener("input", () => { manual = true; });
    select.addEventListener("change", () => { manual = select.value === ""; });

    function options() {
      const q = search.value.trim().toLowerCase();
      const matches = (ids.length ? ids : initial).filter(id => id.toLowerCase().includes(q));
      const value = input.value;
      const fragment = document.createDocumentFragment();
      if (fallback) fragment.append(new Option(t("不启用", "Disabled"), "__none__"));
      const currentListed = matches.includes(value) || (fallback && value === "__none__");
      if (value && input.hidden && !manual && !currentListed) {
        fragment.append(new Option(t("当前 · ", "Current · ") + value, value));
      }
      if (ids.length) {
        const primary = matches.filter(id => likely(id, embedding));
        const other = matches.filter(id => !likely(id, embedding));
        for (const [group, label] of [
          [primary, embedding ? t("可能适合向量检索", "Likely embeddings") : t("可能适合文本生成", "Likely text generation")],
          [other, t("其他模型", "Other models")]
        ]) {
          if (!group.length) continue;
          const section = document.createElement("optgroup");
          section.label = label;
          for (const id of group) section.append(new Option(id, id));
          fragment.append(section);
        }
      } else {
        for (const id of matches) fragment.append(new Option(id, id));
      }
      fragment.append(new Option(t("自定义…", "Custom…"), ""));
      select.replaceChildren(fragment);
      select.value = manual || (!input.hidden && !currentListed) ? "" : value;
      // Never replace the input while the user is typing a custom ID.
      if (!manual && currentListed) input.hidden = true;
      status.textContent = q ? t(`匹配 ${matches.length} 个`, `${matches.length} matches`) : info;
    }

    function valueMissing() {
      return input.value && input.value !== "__none__" && !ids.includes(input.value);
    }

    function render(result) {
      const { reason, models, partial } = result;
      refresh.disabled = !!result.loading;
      bar.toggleAttribute("data-loading", !!result.loading);
      if (result.loading) {
        status.textContent = t("正在获取模型…", "Loading models…");
        return;
      }
      if (models?.length) ids = models;
      if (reason) {
        toggleFilter(false);
        info = message(reason);
        if (ids.length) info += t("，保留上次列表", ". Keeping the previous list.");
        else if (!["draft_key", "endpoint_changed", "removing"].includes(reason))
          info += t("，可使用预设或自定义", ". Presets and custom names still work.");
      } else {
        const prefix = demo ? t("演示 · ", "Demo · ") : "";
        info = prefix + (partial ? t("已获取前 ", "First ") : t("已获取 ", "Loaded ")) +
          ids.length + t(" 个模型", " models");
        if (fallback && valueMissing()) info += t(" · 当前备用模型不在列表内", " · Fallback not listed");
      }
      filter.hidden = ids.length < 8;
      if (filter.hidden) toggleFilter(false);
      options();
    }

    function toggleFilter(open) {
      filter.setAttribute("aria-expanded", String(open));
      search.hidden = !open;
      if (open) search.focus();
      else search.value = "";
    }
    filter.onclick = () => { toggleFilter(search.hidden); options(); };
    search.oninput = options;
    search.onkeydown = e => {
      if (e.key === "Enter") { e.preventDefault(); select.focus(); }
    };
    return { refresh, render, reset() {
      ids = [];
      toggleFilter(false);
      filter.hidden = true;
      options();
    }};
  }

  const controls = new WeakMap();
  function connect(id, provider, force = false) {
    if (!supported.has(provider)) return;
    const container = $(id);
    const picker = container.querySelector(".pref-picker");
    if (!controls.has(picker)) controls.set(picker, mount(container));
    const control = controls.get(picker);
    control.provider = provider;
    control.picker = picker;
    control.refresh.onclick = () => connect(id, provider, true);
    const prefix = provider.toUpperCase();
    const address = form.querySelector(`[data-env-key="${prefix}_BASE_URL"]`);
    const key = form.querySelector(`[data-env-key="${prefix}_API_KEY"]`);
    const clear = form.querySelector(`[data-clear="${prefix}_API_KEY"]`);
    const body = { provider, base_url: address.value.trim() };
    let issue;
    if (body.base_url !== address.defaultValue) issue = "endpoint_changed";
    else if (clear?.checked) issue = "removing";
    else if (key?.value.trim()) {
      if (force) body.api_key = key.value.trim();
      else if (!requests.has(provider)) issue = "draft_key";
    }
    if (issue) {
      control.reset();
      control.render({ reason:issue });
      control.refresh.disabled = issue !== "draft_key";
      return;
    }
    let pending = requests.get(provider);
    if (force || !pending) {
      pending = api("/api/provider-models", {
        method:"POST", body:JSON.stringify(body), timeoutMs:14000
      }).catch(() => ({ reason:"unavailable" }));
      requests.set(provider, pending);
    }
    // A shared OpenAI/Ollama refresh should update both selectors.
    const peers = () => Array.from(document.querySelectorAll("#settingsPanel .pref-picker"))
      .map(p => controls.get(p)).filter(c => c && c.provider === provider);
    const targets = force ? peers() : [control];
    for (const c of targets) c.render({ loading:true });
    pending.then(data => {
      if (requests.get(provider) !== pending) return;
      for (const c of targets) if (c.picker.isConnected) c.render(data);
    });
  }

  function changed(input) {
    const name = input.dataset.envKey || input.dataset.clear || "";
    const match = /^(OPENAI|ANTHROPIC|OLLAMA)_(BASE_URL|API_KEY)$/.exec(name);
    if (!match) return;
    const provider = match[1].toLowerCase();
    requests.delete(provider);
    for (const id of ["llmChoice", "embedChoice"]) {
      const control = controls.get($(id).querySelector(".pref-picker"));
      if (control?.provider === provider) connect(id, provider);
    }
  }
  return { connect, changed, clear: () => requests.clear() };
};
