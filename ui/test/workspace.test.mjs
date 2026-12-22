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

async function workspace(t, width = 1366, height = 768, lang = "zh") {
  const page = await browser.newPage({viewport:{width,height}, reducedMotion:"reduce"});
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("request", req => {
    if (!req.url().startsWith(origin) && !req.url().startsWith("data:")) errors.push(req.url());
  });
  page.on("response", r => { if (r.status() >= 400) errors.push(r.url()); });
  t.after(async () => {await page.close(); assert.deepEqual(errors, []);});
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
