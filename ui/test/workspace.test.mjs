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
  await expect(p.locator(".env-row input").first()).toBeVisible();
  assert.ok((await p.locator(".env-row input").first().boundingBox()).width > 130);
  for (const tab of await p.locator(".settings-index button").all()) {
    await tab.tap();
    await expect(p.locator(".setting-card:visible")).toHaveCount(1);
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
    chat:".chat-main",settings:".setting-card.current"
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
  await p.locator(".settings-index button").filter({hasText:"Decision model"}).click();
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
