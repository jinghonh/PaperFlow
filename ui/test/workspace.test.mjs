import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { chromium, expect } from "@playwright/test";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const root = new URL("../../deployments/desktop/static/", import.meta.url);
let browser, server, origin;
before(async () => {
  server = createServer(async (req, res) => {
    const pathname = new URL(req.url, origin).pathname;
    const file = new URL("." + pathname, root);
    if (!file.href.startsWith(root.href)) return res.writeHead(403).end();
    try {
      const content = await readFile(file);
      const types = {html:"text/html", css:"text/css", js:"text/javascript", webp:"image/webp", woff2:"font/woff2", svg:"image/svg+xml"};
      res.setHeader("content-type", types[pathname.split(".").pop()] || "application/octet-stream");
      res.end(content);
    } catch { res.writeHead(404).end(); }
  });
  await new Promise(resolve => server.listen(0,"127.0.0.1", resolve));
  origin = "http://127.0.0.1:" + server.address().port;
  browser = await chromium.launch({ executablePath: process.env.CHROME_BIN || undefined });
});
after(async () => {
  await browser?.close();
  server?.close();
});

async function workspace(t, width = 1366, height = 768, lang = "zh", context = {}) {
  const session = await browser.newContext({viewport:{width,height}, reducedMotion:"reduce", ...context});
  const page = await session.newPage();
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("request", req => {
    if (!req.url().startsWith(origin) && !req.url().startsWith("data:")) errors.push(req.url());
  });
  page.on("response", r => { if (r.status() >= 400) errors.push(r.url()); });
  t.after(async () => {await session.close(); assert.deepEqual(errors, []);});
  await page.goto(origin + "/index.html?demo=1&lang=" + lang);
  await expect(page.locator(".paper-card")).toHaveCount(4);
  await expect(page.locator("#statusText")).toHaveText(lang === "zh" ? "就绪" : "Ready");
  await page.evaluate(() => document.fonts.ready);
  return page;
}
test("pointer, keyboard, filtering, undo, draft isolation and submission", async t => {
  const p = await workspace(t);
  const first = p.locator(".paper-card").first();
  await p.click("#hideTriagedToggle");
  await first.locator("[data-action=later]").click();
  await expect(first).toBeHidden();
  await p.keyboard.press("u");
  await expect(first).toBeVisible();
  await p.keyboard.press("r");
  await expect(first).toBeHidden();
  await p.reload();
  await expect(p.locator(".paper-card:visible")).toHaveCount(3);
  await p.selectOption("#userSelect","user_lab");
  await expect(p.locator(".paper-card:visible")).toHaveCount(4);
  await p.selectOption("#userSelect","user_demo");
  await expect(p.locator(".paper-card:visible")).toHaveCount(3);
  await p.click("#submitFeedbackBtn");
  await expect(p.locator("#paperFeedbackResult.success")).toBeVisible();
  await expect(p.locator("#submitFeedbackBtn")).toBeDisabled();
  await p.reload();
  await expect(p.locator(".paper-card:visible")).toHaveCount(4);
});
test("local component overlays, language switching and abstracts", async t => {
  const p = await workspace(t);
  await p.click("#openSources");
  await expect(p.locator("#clearSourcesBtn")).toBeVisible();
  await p.click("#clearSourcesBtn");
  await expect(p.locator("#sourceCount")).toHaveText("0");
  await p.click("#selectAllSourcesBtn");
  await p.click("#finishSources");
  await p.click("#batchDetails");
  await expect(p.locator("#filteredStat")).toHaveText("4");
  await p.keyboard.press("Escape");
  await p.locator(".abstract-toggle").first().click();
  await expect(p.locator(".paper-abstract").first()).toBeVisible();
  await p.locator("[data-action=read]").first().click();
  await p.selectOption("#languageSelect","en");
  await expect(p.locator("[data-action=read]").first()).toHaveAttribute("aria-pressed","true");
  await expect(p.locator("#submitAndReadBtn")).toBeEnabled();
  await p.click("#submitAndReadBtn");
  await expect(p.locator("#reports")).toBeVisible();
  await expect(p.locator("#reportViewerBody")).not.toBeEmpty();
});
test("layout across widths, reduced motion and report drill-down", async t => {
  const p = await workspace(t);
  const footer = p.locator(".submit-bar");
  const third = await p.locator(".paper-card").nth(2).boundingBox();
  assert.ok(third.y+third.height < (await footer.boundingBox()).y);
  for (const width of [390,320,768,1024,1280]) {
    await p.setViewportSize({width,height:844});
    for (const view of ["papers","reports","wiki","chat","settings"]) {
      await p.click('[data-view="'+view+'"]');
      await expect(p.locator("#"+view)).toBeVisible();
      await p.waitForTimeout(300);
      assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width,view+" "+width);
      if (view === "papers") {
        const actions = await p.locator(".paper-actions").first().boundingBox();
        assert.ok(actions.y+actions.height < (await footer.boundingBox()).y);
      }
      if (view === "reports" && width === 390) {
        await p.locator(".report-row").first().click();
        await expect(p.locator("#backToList")).toBeVisible();
        await p.click("#backToList");
        await expect(p.locator(".report-list-pane")).toBeVisible();
      }
    }
  }
});
test("English UI with motion enabled and rapid triage", async t => {
  const p = await workspace(t, 1440, 900, "en");
  await p.emulateMedia({reducedMotion:"no-preference"});
  await p.locator("[data-action=read]").first().click();
  await expect(p.locator(".flight-mark")).toHaveCount(1);
  await p.keyboard.press("h");
  for (const key of ["2","3","1"]) await p.keyboard.press(key);
  await expect(p.locator("#triageEmpty")).toBeVisible();
  await p.keyboard.press("u");
  await expect(p.locator(".paper-card:visible")).toHaveCount(1);
  await p.click('[data-view="wiki"]');
  await expect(p.locator(".graph-node").first()).toBeVisible();
  await p.click('[data-view="papers"]');
  await p.setViewportSize({width:390,height:844});
  await expect(p.locator("#submitAndReadBtn")).toBeInViewport();
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),390);
});
test("date window and pulling the same batch keep a pending draft", async t => {
  const p = await workspace(t);
  await p.fill("#daysInput", "7");
  await p.locator("#daysInput").blur();
  await expect(p.locator("#daysInput")).toHaveValue("7");
  await p.click("#nextDayBtn");
  await expect(p.locator("#daysInput")).toHaveValue("6");
  await p.locator("[data-action=skip]").first().click();
  await p.click("#runDailyBtn");
  await expect(p.locator("#runDailyBtn")).toBeEnabled();
  await expect(p.locator("[data-action=skip]").first()).toHaveAttribute("aria-pressed","true");
  await expect(p.locator("#submitAndReadBtn")).toBeDisabled();
  assert.equal(await p.locator(".flight-mark").count(), 0);
});

test("touch triage keeps the active tray, dock and undo reachable", async t => {
  const p = await workspace(t, 390, 844, "zh", {isMobile:true,hasTouch:true,reducedMotion:"no-preference"});
  const dock = p.locator(".rail-nav");
  const tray = p.locator(".submit-bar");
  const first = p.locator(".paper-card").first();
  await expect(tray).not.toBeInViewport();
  await expect(p.locator(".paper-actions").nth(1)).toBeInViewport({ratio:1});
  await p.tap("#dateToggle");
  await expect(p.locator("#paperDate")).toBeVisible();
  await p.tap("#openSources");
  await expect(p.locator("#sourceDrawer")).toHaveAttribute("placement","bottom");
  await p.tap("#finishSources");
  await expect(p.locator("#dateRange")).toBeHidden();
  await first.locator(".abstract-toggle").tap();
  await expect(first.locator(".paper-abstract")).toBeVisible();
  await first.locator(".abstract-toggle").tap();
  await expect(first.locator(".paper-abstract")).toBeHidden();
  await first.locator("[data-action=read]").tap();
  await expect(tray).toBeInViewport();
  await p.waitForTimeout(550);
  const bar = await tray.boundingBox(), nav = await dock.boundingBox();
  assert.ok(bar.y + bar.height <= nav.y && nav.y + nav.height <= 844);
  await p.evaluate(()=>window.scrollTo(0,380));
  await expect(p.locator("#undoTriage")).toBeInViewport();
  await p.tap('[data-view="reports"]');
  await p.tap('[data-view="papers"]');
  await expect.poll(() => p.evaluate(()=>window.scrollY)).toBeGreaterThan(300);
  await p.tap("#undoTriage");
  await expect(tray).not.toHaveClass(/pending/);
  await expect(p.locator(".flight-mark")).toHaveCount(0);
});

test("small screens switch between reports, chat, settings and readable Wiki rows", async t => {
  const p = await workspace(t, 320, 640, "en", {isMobile:true,hasTouch:true});
  const go = async view => p.tap('[data-view="'+view+'"]');
  await go("reports");
  await p.tap("#toggleImport");
  await expect(p.locator("#directArxivId")).toBeVisible();
  await p.tap("#toggleImport");
  await p.locator(".report-row").last().tap();
  await expect(p.locator("#backToList")).toBeInViewport();
  await p.tap("#backToList");
  await expect(p.locator(".report-list-pane")).toBeVisible();
  await go("wiki");
  const result = p.locator(".wiki-list-view .result-item").first();
  await expect(result).toBeVisible();
  assert.ok((await result.boundingBox()).height > 50);
  await p.tap('[data-wiki-view="graph"]');
  await expect(p.locator(".graph-canvas")).toBeVisible();
  await go("chat");
  await p.fill("#chatInput","draft");
  for (const panel of ["history","sources","thread"]) {
    await p.tap('[data-panel="'+panel+'"]');
    await expect(p.locator("#"+panel+"Pane")).toBeVisible();
    await expect(p.locator(".chat-layout > :visible")).toHaveCount(1);
  }
  await expect(p.locator("#chatInput")).toHaveValue("draft");
  await go("settings");
  await expect(p.locator("#readingModes button")).toHaveCount(3);
  await expect(p.locator("#prefDashboard input[type=text]")).toHaveCount(0);
  for (const item of await p.locator("#prefSections button").all()) {
    await item.tap();
    await expect(p.locator("#settingsPanel")).toBeVisible();
    await expect(p.locator(".setting-card:visible")).toHaveCount(1);
    assert.equal(await p.locator("#prefBody").evaluate(el=>el.scrollWidth - el.clientWidth),0);
    await p.tap(".pref-dialog-head button");
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),320);
  }
  await p.setViewportSize({width:844, height:390});
  await go("papers");
  await expect(p.locator("#paperDate")).toBeVisible();
  await expect(p.locator("#dateToggle")).toBeHidden();
  await expect(p.locator(".rail-nav")).toBeInViewport();
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),844);
});

test("appearance follows OS changes until overridden, survives reload, and syncs across tabs", async t => {
  const p = await workspace(t, 1366, 768, "zh", {colorScheme:"dark"});
  const root = p.locator("html");
  const theme = mode => p.locator('input[name=theme][value="'+mode+'"]');
  await expect(theme("system")).toBeChecked();
  await expect(root).toHaveAttribute("data-theme", "dark");
  await expect(root).toHaveCSS("color-scheme", "dark");
  await p.locator('[data-action="later"]').first().click();
  await p.emulateMedia({colorScheme:"light"});
  await expect(root).toHaveAttribute("data-theme", "light");
  await expect(p.locator(".paper-card").first()).toHaveAttribute("data-disposition","later");
  await theme("dark").check();
  await expect(p.locator("#themeChoice")).toHaveText("深色");
  await p.emulateMedia({colorScheme:"dark"});
  await p.emulateMedia({colorScheme:"light"});
  await expect(root).toHaveAttribute("data-theme","dark");
  await p.reload();
  await expect(theme("dark")).toBeChecked();
  await expect(root).toHaveCSS("color-scheme","dark");
  await expect(p.locator("meta[name=theme-color]")).toHaveAttribute("content","#111b1b");

  const other = await p.context().newPage();
  await other.emulateMedia({colorScheme:"dark"});
  await other.goto(p.url());
  await theme("light").check();
  await expect(other.locator("html")).toHaveAttribute("data-theme","light");
  await expect(other.locator("#themeChoice")).toHaveText("浅色");
  await theme("system").check();
  await expect(other.locator("html")).toHaveAttribute("data-theme","dark");
  await expect(root).toHaveAttribute("data-theme","light");
  await other.close();
});

test("mobile profile exposes translated theme controls and all panes use dark surfaces", async t => {
  const p = await workspace(t, 390, 844, "en", {isMobile:true,hasTouch:true,colorScheme:"light"});
  await p.tap("#profileToggle");
  await p.getByRole("radio", {name:"Dark", exact:true}).tap();
  await expect(p.locator("#themeChoice")).toHaveText("Dark");
  await expect(p.locator("html")).toHaveClass(/sl-theme-dark/);
  await p.tap("#profileToggle");
  await p.tap("#openSources");
  await expect(p.locator("#sourceDrawer").locator('[part="panel"]')).toHaveCSS("background-color","rgb(26, 39, 38)");
  await p.tap("#finishSources");
  for (const [view, panel] of Object.entries({
    papers:".paper-card",reports:".report-list-pane",wiki:".wiki-main",
    chat:".chat-main",settings:".pref-block"
  })) {
    await p.tap('[data-view="'+view+'"]');
    await expect(p.locator(panel).first()).toHaveCSS("background-color","rgb(26, 39, 38)");
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),390);
  }
  await p.tap("#profileToggle");
  await p.getByRole("radio",{name:"System",exact:true}).tap();
  await expect(p.locator("html")).toHaveCSS("color-scheme","light");
  await p.emulateMedia({colorScheme:"dark"});
  await expect(p.locator("html")).toHaveCSS("color-scheme","dark");
});

test("switching themes works even when browser storage is unavailable", async t => {
  const p = await workspace(t);
  await p.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {get(){throw new DOMException("Storage disabled","SecurityError");}});
  });
  await p.reload();
  await expect(p.locator(".paper-card")).toHaveCount(4);
  await p.getByRole("radio", {name:"深色", exact:true}).check();
  await expect(p.locator("html")).toHaveAttribute("data-theme", "dark");
  await p.selectOption("#languageSelect","en");
  await expect(p.locator("#themeChoice")).toHaveText("Dark");
});

test("decision provider is independent, optional and localized", async t => {
  const p = await workspace(t, 390, 844, "en");
  await p.click('[data-view="settings"]');
  await p.click('#prefSections [data-section="advanced"]');
  await p.getByRole("button", {name:/Decision model/}).click();
  await expect(p.locator("#decisionEnabled")).not.toBeChecked();
  await expect(p.locator("#decisionPrivacy")).toBeHidden();
  await p.selectOption("#decisionFallback","llm");
  await expect(p.locator("#decisionPrivacy")).toBeVisible();
  await p.selectOption("#decisionProvider", "openai");
  await expect(p.locator("#decisionModel")).toHaveAttribute("placeholder","gpt-6-luna");
  await expect(p.locator("#decisionKey")).toHaveValue("");
  await expect(p.locator("#decisionKey")).toHaveAttribute("type","password");
  await p.fill("#decisionKey", "test-only");
  await p.selectOption("#decisionProvider","jev");
  await expect(p.locator("#decisionKey")).toHaveValue("");
  await expect(p.locator("#decisionUrl")).toHaveAttribute("placeholder","https://api.typesafe.ai/v1");
  await p.click("#testDecisionBtn");
  await expect(p.locator("#decisionStatus")).toContainText("demo mode");
  await expect(p.locator("#decisionEnabled")).not.toBeChecked();
  await p.click("#saveDecisionBtn");
  await expect(p.locator("#decisionStatus")).toContainText("Demo only");
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),390);
});

test("reading presets, undo, custom limits, search and report cancellation", async t => {
  const p = await workspace(t);
  await p.click('[data-view="settings"]');
  const modes = p.locator("#readingModes button");
  await expect(modes.nth(1)).toHaveAttribute("aria-pressed","true");
  await modes.first().click();
  await expect(p.locator("#limitDisplay")).toHaveText("10");
  await expect(p.locator("#relevanceThreshold")).toHaveValue("75");
  await expect(p.locator('[data-pref-mode="brief"]')).toHaveAttribute("aria-pressed","true");
  await p.click("#undoSetting");
  await expect(p.locator("#limitDisplay")).toHaveText("30");
  await p.click("#limitChoose");
  await p.fill("#dailyLimitInput", "123");
  await p.click("#saveSettingsBtn");
  await expect(p.locator("#limitDisplay")).toHaveText("123");
  await expect(p.locator("#customMode")).toBeVisible();
  await p.keyboard.press("/");
  await p.fill("#prefQuery","Wiki");
  await p.keyboard.press("Enter");
  await p.click("#wikiIngestSetting");
  await p.click('[data-pref-mode="deep"]');
  await p.keyboard.press("Escape");
  await expect(p.locator("#wikiIngestSetting")).toBeChecked();
  await expect(p.locator('[data-pref-mode="standard"]')).toHaveAttribute("aria-pressed","true");
  await p.click("#wikiIngestSetting");
  await expect(p.locator("#undoSetting")).toBeVisible();
  await expect(p.locator("#prefDashboard")).not.toHaveAttribute("inert","");
  await p.click('[data-view="papers"]');
  await p.click('[data-view="settings"]');
  await expect(p.locator("#wikiIngestSetting")).not.toBeChecked();
  await expect(p.locator("#limitDisplay")).toHaveText("123");
});

test("setup guide keeps a draft, reveals relevant credentials and commits only on confirmation", async t => {
  const p = await workspace(t,390,844,"en");
  await p.click('[data-view="settings"]');
  await p.click("#setupGuide");
  await p.click('#guideModes [data-reading="2"]');
  await p.click("#guideNext");
  await p.click("#settingEnableOpenReview");
  await p.click("#guideNext");
  await p.click('[name=PAPERFLOW_LLM_PROVIDER][value=ollama]');
  await expect(p.locator('#llmChoice select')).toHaveValue("qwen2.5:7b-instruct");
  await expect(p.locator('[data-env-key="OPENAI_API_KEY"]')).toBeHidden();
  await p.click("#guideNext");
  await expect(p.locator("#guideReview")).toContainText("ollama");
  await p.keyboard.press("Escape");
  await expect(p.locator("#limitDisplay")).toHaveText("30");
  await expect(p.locator("[data-section=model]").first()).toContainText("gpt-4o");
  await p.click("#setupGuide");
  await p.click('#guideModes [data-reading="2"]');
  await p.click("#guideNext");
  await expect(p.locator("#settingEnableOpenReview")).toBeChecked();
  await p.click("#guideNext");
  await p.click('[name=PAPERFLOW_LLM_PROVIDER][value=mock]');
  await p.click("#guideNext");
  await p.click("#guideNext");
  await expect(p.locator("#settingsPanel")).toBeHidden();
  await expect(p.locator("#limitDisplay")).toHaveText("50");
  await expect(p.locator("#prefSections [data-section=model]")).toContainText("mock-llm");
});

test("RSS needs an address and provider secrets are never copied into endpoint changes", async t => {
  const p = await workspace(t);
  await p.click('[data-view="settings"]');
  await p.click('#prefSections [data-section=source]');
  await p.click("#settingEnableCustomRss");
  await p.click("#saveSettingsBtn");
  await expect(p.locator("#prefMessage")).toContainText("RSS");
  await p.fill("#sourceUrlInput","https://example.org/feed.xml");
  await p.click("#addSourceUrlBtn");
  await expect(p.locator("#customSourcesList strong")).toHaveCount(1);
  await p.click("#saveSettingsBtn");
  await expect(p.locator("#settingsPanel")).toBeHidden();
  await p.click('#prefSections [data-section=source]');
  await expect(p.locator("#customSourcesList strong")).toHaveText("https://example.org/feed.xml");
  await p.keyboard.press("Escape");
  await p.click('#prefSections [data-section=model]');
  await expect(p.locator('[data-env-key=OPENAI_API_KEY]')).toHaveValue("");
  await p.click("#openaiEndpoint summary");
  await p.fill("[data-env-key=OPENAI_BASE_URL]","https://example.invalid/v1");
  await p.click("#saveSettingsBtn");
  await expect(p.locator("#prefMessage")).toContainText("重新输入");
  await p.keyboard.press("Escape");
  await p.click('#prefSections [data-section=model]');
  await expect(p.locator("[data-env-key=OPENAI_BASE_URL]")).toHaveValue("");
});

test("model list is fetched on demand, shared across selectors and refreshed without changing settings", async t => {
  const p = await workspace(t,390,844);
  const queries = [], saves = [];
  let slowReply;
  const slow = new Promise(resolve => {slowReply = resolve;});
  await p.route("**/api/**", async route => {
    const req = route.request();
    const path = new URL(req.url()).pathname;
    let data = {};
    if (path === "/api/settings") {
      if (req.method() === "POST") saves.push(req.postDataJSON().values);
      data = {editable_env:{
        OPENAI_API_KEY:{value:"***",present:true,is_secret:true},
        PAPERFLOW_LLM_PROVIDER:{value:"openai"},PAPERFLOW_LLM_MODEL:{value:"my-model"},
        PAPERFLOW_EMBED_PROVIDER:{value:"openai"},PAPERFLOW_EMBED_MODEL:{value:"my-embed"}
      }};
    } else if (path === "/api/provider-models") {
      const payload = req.postDataJSON();
      queries.push(payload);
      if (payload.provider === "ollama") {
        await slow;
        data = {models:["late-result"]};
      } else if (payload.provider === "anthropic") {
        data = {reason:"unauthorized",models:[]};
      } else {
        data = {models:["my-model","my-embed","gateway/new-"+queries.length, "a","b","c","d","e","f"]};
      }
    } else if (path === "/api/users") data = {users:["user_demo"]};
    await route.fulfill({json:{ok:true,...data}});
  });
  await p.goto(origin+"/index.html?lang=zh#settings");
  await p.waitForSelector("#prefDashboard:not([inert])");
  assert.equal(queries.length,0);
  await p.click("#prefSections [data-section=model]");
  const llm = p.locator("#llmChoice select");
  await expect(llm).toHaveValue("my-model");
  await expect(llm.locator('option[value="gateway/new-1"]')).toHaveCount(1);
  assert.deepEqual(queries,[{provider:"openai",base_url:""}]);
  await p.click("#embeddingOptions summary");
  await expect(p.locator("#embedChoice optgroup").first().locator("option")).toHaveText(["my-embed"]);
  assert.equal(queries.length,1);
  await p.click("#llmChoice [data-filter]");
  await p.fill("#llmChoice .catalog-filter","gateway");
  await expect(llm.locator("optgroup option")).toHaveCount(1);
  await p.click("#llmChoice [data-filter]");
  await p.click("#llmChoice [data-refresh]");
  await expect(p.locator('#embedChoice option[value="gateway/new-2"]')).toHaveCount(1);
  await expect(llm).toHaveValue("my-model");
  await p.click('[name="PAPERFLOW_LLM_PROVIDER"][value=ollama]');
  await expect.poll(()=>queries.length).toBe(3);
  await p.click('[name="PAPERFLOW_LLM_PROVIDER"][value=anthropic]');
  slowReply();
  await expect(p.locator("#llmChoice [role=status]")).toContainText("权限");
  await expect(llm.locator('option[value="late-result"]')).toHaveCount(0);
  await llm.selectOption("");
  await p.fill("#llmChoice input[data-env-key]","draft-model");
  await p.fill("[data-env-key=ANTHROPIC_API_KEY]","temporary-key");
  assert.equal(queries.length,4);
  await p.click("#llmChoice [data-refresh]");
  await expect.poll(()=>queries.length).toBe(5);
  assert.equal(queries.at(-1).api_key,"temporary-key");
  await expect(p.locator("#llmChoice input[data-env-key]")).toHaveValue("draft-model");
  await p.keyboard.press("Escape");
  assert.deepEqual(saves,[]);
  await p.click("#prefSections [data-section=model]");
  await expect(llm.locator('option[value="gateway/new-6"]')).toHaveCount(1);
  await llm.selectOption("gateway/new-6");
  await p.click("#saveSettingsBtn");
  await expect(p.locator("#settingsPanel")).toBeHidden();
  assert.deepEqual(saves,[{PAPERFLOW_LLM_MODEL:"gateway/new-6"}]);
});

test("advanced reading timeout and catalog-backed fallback survive a panel round trip", async t => {
  const p = await workspace(t,390,844);
  await p.click('[data-view=settings]');
  await p.click('#prefSections [data-section=advanced]');
  await expect(p.locator("#readingTimeout")).toHaveValue("300");
  await expect(p.locator('#fallbackOptions optgroup option[value="gpt-4.1-mini"]')).toHaveCount(1);
  await expect(p.locator('#fallbackOptions option[value="GPT-4o"]')).toHaveCount(0);
  await p.selectOption("#fallbackOptions select","gpt-4.1-mini");
  await p.selectOption("#readingTimeout","600");
  await p.click("#saveAdvancedSettingsBtn");
  await p.click('#prefSections [data-section=advanced]');
  await expect(p.locator("#fallbackOptions select")).toHaveValue("gpt-4.1-mini");
  await expect(p.locator("#readingTimeout")).toHaveValue("600");
  await p.selectOption("#fallbackOptions select","__none__");
  await p.click("#saveAdvancedSettingsBtn");
  await p.click('#prefSections [data-section=advanced]');
  await expect(p.locator("#fallbackOptions select")).toHaveValue("__none__");
});

test("template warning, background regeneration, revision-safe annotations and reload", async t => {
  const p = await workspace(t,390,844);
  const report = {report_id:"r1",title:"Example",user_id:"user_demo",arxiv_id:"2612.41116",
    markdown:"Old",generation_status:"template",generation_model:"PaperFlow template",can_regenerate:true};
  const task = {user_id:"user_demo",task_id:"reading_example",original_id:"r1",kind:"regenerate",
    total_count:1,completed_count:0,progress_ids:["progress"],phases:["generating"],status:"running",
    created_docs:[{report_id:"progress",title:"Example"}]};
  let submitted = 0;
  await p.route("**/api/**",async route=>{
    const req=route.request();
    const path=new URL(req.url()).pathname;
    let result={};
    if (path==="/api/users") result={users:["user_demo"]};
    if (path==="/api/reports") result={reports:[report]};
    if (path==="/api/reports/content") result={report};
    if (path==="/api/read/regenerate"){
      assert.equal(req.postDataJSON().report_id,"r1");
      submitted++;
      result={task};
    }
    if (path==="/api/read/status") result={task:submitted?task:null};
    await route.fulfill({json:{ok:true,...result}});
  });
  await p.evaluate(()=>localStorage.setItem("paperflow.report.annotations.r1","<p>Old annotation</p>"));
  await p.goto(origin+"/index.html?lang=zh#reports");
  await p.click('.report-row');
  await expect(p.locator("#reportBadge")).toHaveText("模板报告");
  await expect(p.locator("#reportViewerBody")).toHaveText("Old annotation");
  p.once("dialog",dialog=>dialog.accept());
  await p.click('#regenerateReport');
  await expect(p.locator('#readingProgress')).toContainText("重新生成");
  await p.reload();
  await expect(p.locator('#readingProgress')).toContainText("AI 精读");
  Object.assign(report,{markdown:"New analysis",generation_status:"fallback",generation_model:"gpt-4o",report_revision:"new"});
  Object.assign(task,{status:"completed",completed_docs:[report],created_docs:[report],completed_count:1,fallback_count:1});
  await expect(p.locator('#readingProgress')).toBeHidden();
  await expect(p.locator("#reportBadge")).toHaveText("备用模型精读");
  await expect(p.locator("#reportViewerBody")).toHaveText("New analysis");
  assert.equal(submitted,1);
});
