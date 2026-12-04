import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { JSDOM } from "jsdom";
import { chromium } from "@playwright/test";
import { preview } from "vite";
import { marketPages, siteOrigin } from "../dist-ssr/entry-server.js";

const out = process.env.MARKET_QA_DIR || "C:/Users/Rodrigo/AppData/Local/Temp/rosa-market-preview-20261204";
await mkdir(out, { recursive: true });
const server = process.env.MARKET_BASE_URL ? null : await preview({ appType: "mpa", preview: { host: "127.0.0.1", port: 4213, strictPort: true } });
const base = process.env.MARKET_BASE_URL || "http://127.0.0.1:4213";
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || (process.platform === "win32" ? "msedge" : undefined) });
const report = { base, markets: [], requests: [], errors: [], tests: [], focusChecks: [] };
try {
  const context = await browser.newContext();
  for (const market of marketPages) {
    const response = await context.request.get(base + market.path);
    assert.equal(response.status(), 200, market.path);
    const doc = new JSDOM(await response.text()).window.document;
    assert.equal(doc.documentElement.lang, market.locale);
    assert.equal(doc.querySelectorAll("h1").length, 1);
    assert.equal(doc.querySelector("h1").textContent, market.heading);
    assert.equal(doc.title, market.title);
    assert.equal(doc.querySelector('meta[name="description"]').content, market.description);
    assert.equal(doc.querySelector('link[rel="canonical"]').href, siteOrigin + market.path);
    assert.equal(doc.querySelectorAll('link[hreflang]').length, marketPages.length);
    for (const alternate of marketPages) assert.equal(doc.querySelector(`link[hreflang="${alternate.locale}"]`).href, siteOrigin + alternate.path);
    assert.equal(doc.querySelector("#contact-market option[selected]").value, market.code);
    report.markets.push({ code: market.code, path: market.path, locale: market.locale, initialHtml: true });
  }
  assert.equal((await context.request.get(base + "/es/nonexistent-market-test")).status(), 404);
  await context.close();

  for (const [width, height, theme] of [[1440, 900, "light"], [390, 844, "dark"], [320, 740, "light"], [820, 900, "dark"]]) {
    const ctx = await browser.newContext({ viewport: { width, height }, colorScheme: theme, reducedMotion: "reduce" });
    await ctx.addInitScript(({ theme }) => {
      localStorage.setItem("rosa-language", "en");
      localStorage.setItem("rosa-theme", theme);
      window.__demoConfirmations = [];
      window.addEventListener("rosa:demo-confirmed", event => window.__demoConfirmations.push(event.detail));
    }, { theme });
    await ctx.route("https://formsubmit.co/**", async route => {
      // Intercepted test destination only. No test lead reaches the live inbox.
      report.requests.push(route.request().postDataJSON());
      await route.fulfill({ status: 200, json: { success: true } });
    });
    const page = await ctx.newPage();
    page.on("pageerror", error => report.errors.push(error.message));
    for (const market of marketPages) {
      await page.goto(base + market.path, { waitUntil: "domcontentloaded", referer: "https://www.google.com/" });
      await page.locator(".market-hero img").evaluate(image => image.decode());
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(300);
      assert.equal(await page.locator("html").getAttribute("lang"), market.locale);
      assert.equal(await page.locator("h1").textContent(), market.heading);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false, `${market.code} overflow ${width}`);
      const bounds = await page.locator("h1").boundingBox();
      const hero = await page.locator(".market-hero").boundingBox();
      assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= width + 1 && bounds.y + bounds.height < hero.y + hero.height, `${market.code} heading bounds ${width}`);
      assert.ok(hero.y + hero.height < height, `${market.code} next section ${width}`);
      await page.screenshot({ path: `${out}/${market.code}-${width}.png` });
      const primary = page.locator('.market-intro a[href="#contact"]');
      await primary.focus();
      await page.keyboard.press("Tab");
      await page.keyboard.press("Shift+Tab");
      const focus = await primary.evaluate(element => {
        const style = getComputedStyle(element);
        return { visible: element.matches(":focus-visible"), outline: style.outlineColor, width: parseFloat(style.outlineWidth), surface: getComputedStyle(element.closest("main")).backgroundColor };
      });
      const luminance = color => {
        const rgb = color.match(/[\d.]+/g).slice(0, 3).map(Number).map(value => value / 255).map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
        return .2126 * rgb[0] + .7152 * rgb[1] + .0722 * rgb[2];
      };
      const a = luminance(focus.outline), b = luminance(focus.surface);
      const contrast = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
      assert.ok(focus.visible && focus.width >= 2 && contrast >= 3, `${market.code} primary focus contrast: ${contrast}`);
      report.focusChecks.push({ market: market.code, viewportWidth: width, theme, ...focus, contrast });
      if (market.code === "MX" && [1440, 390].includes(width)) await page.screenshot({ path: `${out}/MX-focus-${width}.png` });
      const summary = page.locator(".market-faq summary").first();
      await summary.focus();
      await page.keyboard.press("Enter");
      assert.equal(await summary.evaluate(element => element.parentElement.open), true);
      await page.locator('.market-intro a[href="#contact"]').click();
      await page.waitForTimeout(180);
      const contactY = await page.locator("#contact").evaluate(element => element.getBoundingClientRect().top);
      assert.ok(contactY > 60 && contactY < 160, `Native contact anchor ${contactY}`);
      assert.equal(await page.locator("#contact-market").inputValue(), market.code);
      for (const link of await page.locator('.market-products a[href],.market-links a[href]').evaluateAll(elements => [...new Set(elements.map(element => element.getAttribute("href")))])) {
        assert.equal((await ctx.request.get(base + link)).status(), 200, link);
      }
      if (width === 390) {
        await page.locator("#contact-name").focus();
        await page.keyboard.press("Tab");
        assert.equal(await page.locator("#contact-email").evaluate(element => element === document.activeElement), true);
        for (const [name, value] of Object.entries({ name: "QA Manager", email: "qa@example.invalid", organization: "QA Club", city: "QA City", courts: "3" })) await page.locator(`#contact-${name}`).fill(value);
        assert.equal(await page.getByRole("button", { name: market.form.submit, exact: true }).isDisabled(), true);
        const selected = market.code === "MX" ? "DE" : market.code;
        await page.locator("#contact-market").selectOption(selected);
        await page.locator("#contact-privacy").click();
        await page.screenshot({ path: `${out}/${market.code}-form-390.png` });
        const before = report.requests.length;
        await page.getByRole("button", { name: market.form.submit, exact: true }).click();
        await page.getByRole("status").filter({ hasText: market.form.successTitle }).waitFor();
        const statusY = await page.getByRole("status").filter({ hasText: market.form.successTitle }).evaluate(element => ({ y: element.getBoundingClientRect().top, focused: element === document.activeElement }));
        assert.ok(statusY.focused && statusY.y >= 60 && statusY.y < height - 100, "Confirmation must stay in view and receive focus");
        assert.equal(report.requests.length, before + 1);
        const payload = report.requests.at(-1);
        assert.equal(payload.market, selected);
        assert.equal(payload.locale, market.locale);
        assert.equal(payload.source, "search_referral");
        assert.equal(payload.page, market.path);
        const events = await page.evaluate(() => window.__demoConfirmations);
        assert.equal(events.length, 1);
        assert.equal(events[0].submissionId, payload.submissionId);
        assert.equal(events[0].email, undefined);
        await page.screenshot({ path: `${out}/${market.code}-confirmed-390.png` });
        if (marketPages.length > 1) {
          const next = marketPages[(marketPages.indexOf(market) + 1) % marketPages.length];
          await page.locator('button[aria-controls="mobile-navigation"]').click();
          await page.locator("#mobile-navigation").getByRole("button", { name: /idioma|sprache/i }).click();
          await page.getByRole("menuitem", { name: `${next.name} · ${next.locale}`, exact: true }).click();
          await page.waitForURL(base + next.path);
          assert.equal(await page.locator("html").getAttribute("lang"), next.locale);
        }
      }
      if (width === 1440 && market.code === "MX") {
        await page.locator(".market-products").screenshot({ path: `${out}/MX-products-1440.png` });
        const video = page.locator("#match-proof video");
        await video.evaluate(async element => { element.muted = true; await element.play(); });
        await page.waitForFunction(() => document.querySelector("#match-proof video").currentTime > 0.1);
        const media = await video.evaluate(element => ({ width: element.videoWidth, height: element.videoHeight, duration: element.duration }));
        assert.equal(media.width, 1280);
        assert.ok(media.duration > 27 && media.duration < 28);
        await video.evaluate(element => element.pause());
        await page.locator("#match-proof").screenshot({ path: `${out}/MX-proof-1440.png` });
      }
      report.tests.push(`${market.code} ${width}px ${theme}: layout, locale, anchors, FAQ keyboard, primary focus >=3:1, product links${width === 390 ? ", one confirmed test enquiry" : ""}`);
      console.log("Passed", report.tests.at(-1));
    }
    await ctx.close();
  }
  for (const market of marketPages) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await ctx.route("https://formsubmit.co/**", async route => {
      report.requests.push(route.request().postDataJSON());
      await route.fulfill({ status: 200, json: { success: true } });
    });
    await page.goto(base + market.path);
    await page.locator(".market-products article h3 a").first().click();
    await page.waitForURL(url => url.pathname === "/products/vision");
    assert.equal(new URL(page.url()).searchParams.get("market"), market.code);
    await page.locator("#contact-market").waitFor();
    assert.equal(await page.locator("#contact-market").inputValue(), market.code);
    assert.equal(await page.locator("html").getAttribute("lang"), market.locale);
    await page.locator('.studio-actions a[href="#contact"]').first().click();
    for (const [name, value] of Object.entries({ name: "QA Feature", email: "feature@example.invalid", organization: "QA Feature Club", city: "QA City", courts: "2" })) await page.locator(`#contact-${name}`).fill(value);
    await page.locator("#contact-privacy").click();
    const before = report.requests.length;
    await page.getByRole("button", { name: market.form.submit, exact: true }).click();
    await page.getByRole("status").filter({ hasText: market.form.successTitle }).waitFor();
    assert.equal(report.requests.length, before + 1);
    assert.equal(report.requests.at(-1).market, market.code);
    assert.equal(report.requests.at(-1).locale, market.locale);
    assert.equal(report.requests.at(-1).page, "/products/vision");
    assert.equal(report.requests.at(-1).source, "unknown");
    await page.screenshot({ path: `${out}/${market.code}-via-vision-390.png` });
    report.tests.push(`${market.code}: country → Vision → localized confirmed demo retains country and locale`);
    console.log("Passed", report.tests.at(-1));
    await ctx.close();
  }
  assert.deepEqual(report.errors, []);
  console.log(`Passed ${report.tests.length} market/browser cases; ${report.requests.length} intercepted enquiries, no live submission.`);
} finally {
  // Keep the receipt free of test email/name/contact fields.
  report.requests = report.requests.map(({ submissionId, market, locale, page, source }) => ({ submissionId, market, locale, page, source }));
  await writeFile(`${out}/report-${marketPages.length}.json`, JSON.stringify(report, null, 2));
  await browser.close();
  if (server) await new Promise(resolve => server.httpServer.close(resolve));
}
