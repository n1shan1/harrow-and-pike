// Makes the portfolio screenshots and a one-minute recording of the running site.
// Run: npm run assets, or with another address: npm run assets -- https://example.com
import { copyFileSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium, type Page } from "@playwright/test";

const site = process.argv[2] ?? "http://localhost:3006";
const docs = fileURLToPath(new URL("../docs/", import.meta.url));

/** Fills in the whole form, up to the last button. */
async function fillIn(page: Page, wait = 0) {
  const pause = () => page.waitForTimeout(wait);
  await page.getByRole("radio", { name: /A leak or a repair/ }).check(); await pause();
  await page.getByRole("radio", { name: /Water is coming/ }).check(); await pause();
  await page.getByRole("button", { name: /Continue to the address/ }).click(); await pause();
  await page.getByLabel("Street and house number").fill("12 Wren Hollow"); await pause();
  await page.getByLabel("City or town").fill("Dublin");
  await page.getByLabel("ZIP code").fill("43017"); await pause();
  await page.getByRole("button", { name: /your details/ }).click(); await pause();
  await page.getByLabel("Your name").fill("Dana Whitcomb");
  await page.getByLabel("Phone", { exact: true }).fill("(614) 555-0187"); await pause();
  await page.getByRole("checkbox").check();
}

async function pictures() {
  const browser = await chromium.launch();
  for (const [name, width, height] of [["desktop", 1440, 900], ["mobile", 390, 844]] as const) {
    const page = await browser.newPage({ locale: "en-US", viewport: { width, height }, deviceScaleFactor: name === "mobile" ? 2 : 1 });
    const shot = async (what: string) => { await page.waitForTimeout(700); await page.screenshot({ path: `${docs}images/${name}-${what}.png` }); };
    const show = (selector: string, share: number) => page.locator(selector).evaluate((e, part) => scrollTo({ top: e.getBoundingClientRect().top + scrollY + e.clientHeight * part - innerHeight * 0.08, behavior: "instant" }), share);
    await page.goto(site, { waitUntil: "networkidle" });
    await shot("home");
    await show(".compare-stage", 0);
    await shot("before-after");
    await page.goto(`${site}/roof-replacement`, { waitUntil: "networkidle" });
    await show(".layers", 0.55);
    await shot("layers");
    await page.goto(`${site}/service-area`, { waitUntil: "networkidle" });
    await shot("service-area");
    await page.goto(`${site}/inspection`, { waitUntil: "networkidle" });
    await shot("form");
    await fillIn(page);
    await page.getByRole("button", { name: "Request the inspection" }).click();
    await page.getByRole("heading", { level: 1, name: /request/i }).waitFor();
    await shot("sent");
    await page.close();
  }
  await browser.close();
}

async function film() {
  const browser = await chromium.launch();
  const size = { width: 1280, height: 720 };
  const context = await browser.newContext({ locale: "en-US", viewport: size, recordVideo: { dir: `${docs}recording`, size } });
  const page = await context.newPage();
  /** A caption at the bottom of the recording. It is not part of the site. */
  const say = async (text: string, seconds: number) => {
    await page.evaluate((words) => {
      const bar = document.querySelector<HTMLElement>("#caption") ?? document.body.appendChild(Object.assign(document.createElement("div"), { id: "caption" }));
      bar.textContent = words;
      bar.style.cssText = "position:fixed;inset:auto 0 0;z-index:9;padding:16px 32px;background:#1c2329;color:#fff;font-size:24px;font-weight:600;text-align:center";
    }, text);
    await page.waitForTimeout(seconds * 1000);
  };
  /** Scrolls at a steady speed, as a hand would. */
  const scroll = (distance: number, seconds: number) => page.evaluate(([by, time]) => new Promise<void>((done) => {
    const from = scrollY, start = performance.now();
    requestAnimationFrame(function step(now) {
      const part = Math.min(1, (now - start) / (time * 1000));
      scrollTo({ top: from + by * part, behavior: "instant" });
      if (part < 1) requestAnimationFrame(step); else done();
    });
  }), [distance, seconds] as const);
  const topOf = (selector: string) => page.locator(selector).evaluate((e) => e.getBoundingClientRect().top);

  await page.goto(site, { waitUntil: "networkidle" });
  await say("Your roof leaks. Who do you call, and what will they do?", 5);
  await say("The same roof after a storm, and repaired.", 0);
  await scroll(await topOf(".compare-stage") - 40, 2.5);
  const stage = (await page.locator(".compare-stage").boundingBox())!;
  await page.mouse.move(stage.x + stage.width / 2, stage.y + stage.height / 2);
  await page.mouse.down();
  await page.mouse.move(stage.x + stage.width * 0.15, stage.y + stage.height / 2, { steps: 50 });
  await page.mouse.move(stage.x + stage.width * 0.85, stage.y + stage.height / 2, { steps: 80 });
  await page.mouse.up();
  await page.waitForTimeout(1500);
  await page.goto(`${site}/roof-replacement`, { waitUntil: "networkidle" });
  await say("What are you paying for? Scroll, and the roof is built layer by layer.", 1.5);
  await scroll(await topOf(".layers") - 40, 1.5);
  await scroll(await page.locator(".layers").evaluate((e) => e.clientHeight - innerHeight * 0.8), 15);
  await page.goto(`${site}/inspection`, { waitUntil: "networkidle" });
  await say("Asking for an inspection takes three short steps.", 2);
  await fillIn(page, 900);
  await say("The answers stay if something goes wrong. A request is never saved twice.", 4);
  await page.getByRole("button", { name: "Request the inspection" }).click();
  await page.getByRole("heading", { level: 1, name: /request/i }).waitFor();
  await say("The request goes straight to the owner’s dashboard.", 5);
  await say("Concept project. The company is invented, and every picture was made on a computer.", 4);
  const video = page.video()!;
  await context.close();
  copyFileSync(await video.path(), `${docs}demo.webm`);
  rmSync(`${docs}recording`, { recursive: true });
  await browser.close();
}

await Promise.all([pictures(), film()]);
console.log("Saved docs/images and docs/demo.webm");
