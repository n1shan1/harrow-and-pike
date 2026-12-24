import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = ["/", "/roof-repair", "/roof-replacement", "/storm-damage", "/projects", "/service-area", "/about", "/inspection", "/privacy"];

for (const path of PAGES) {
  test(`${path} is sound at three widths`, async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (m) => { if (["error", "warning"].includes(m.type())) problems.push(m.text()); });
    page.on("pageerror", (e) => problems.push(e.message));
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const width of [360, 768, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      expect((await page.goto(path))!.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("footer")).toContainText("Concept project");
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `overflow at ${width}`).toBeLessThanOrEqual(0);
      // Load the pictures further down, so that a missing one counts as a problem.
      await page.evaluate(() => document.querySelectorAll("img").forEach((i) => { i.loading = "eager"; }));
      await expect.poll(() => page.evaluate(() => [...document.images].filter((i) => i.checkVisibility() && !(i.complete && i.naturalWidth)).map((i) => i.src))).toEqual([]);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" ")}`), `accessibility at ${width}`).toEqual([]);
    }
    expect(problems).toEqual([]);
  });
}

test("every link on the site leads somewhere", async ({ page, request }) => {
  const links = new Set<string>();
  for (const path of PAGES) {
    await page.goto(path);
    for (const href of await page.locator("a[href^='/'], a[href^='#']").evaluateAll((all) => all.map((a) => (a as HTMLAnchorElement).href))) links.add(href);
  }
  expect(links.size).toBeGreaterThan(PAGES.length);
  for (const link of links) {
    const { pathname, search, hash } = new URL(link);
    const answer = await request.get(pathname + search);
    expect(answer.status(), link).toBe(200);
    if (hash) expect(await answer.text(), link).toContain(`id="${hash.slice(1)}"`);
  }
});

test("search engines get a title, a description and a share image for each page", async ({ page, request }) => {
  const titles = new Set<string>(), descriptions = new Set<string>();
  for (const path of PAGES) {
    await page.goto(path);
    titles.add(await page.title());
    descriptions.add((await page.locator("meta[name=description]").getAttribute("content"))!);
    await expect(page.locator("meta[property='og:image']")).toHaveCount(1);
  }
  expect([titles.size, descriptions.size]).toEqual([PAGES.length, PAGES.length]);
  const map = await (await request.get("/sitemap.xml")).text();
  for (const path of PAGES) expect(map).toContain(`${path === "/" ? "" : path}</loc>`);
  expect((await request.get("/opengraph-image.jpg")).status()).toBe(200);
});

test("an unknown page says so and helps", async ({ page }) => {
  expect((await page.goto("/gutters"))!.status()).toBe(404);
  await expect(page.locator("main").getByRole("link").first()).toBeVisible();
});

test("the phone menu opens, closes with Escape and leads to a page", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  await menu.click();
  const link = page.getByRole("link", { name: "Storm damage" }).filter({ visible: true }).first();
  await expect(link).toBeInViewport();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await link.click();
  await expect(page).toHaveURL("/storm-damage");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("After a storm");
});

test("calling and asking stay in reach on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/");
  const bar = page.getByRole("navigation", { name: "Quick contact" });
  for (const y of [0, 2500, 6000]) {
    await page.evaluate((top) => scrollTo(0, top), y);
    await expect(bar.getByRole("link", { name: "Call" })).toBeInViewport();
  }
  await expect(bar.getByRole("link", { name: "Call" })).toHaveAttribute("href", "tel:+16145550142");
  await bar.getByRole("link", { name: "Request an inspection" }).click();
  await expect(page).toHaveURL("/inspection");
});

test("the before and after picture works with the keyboard", async ({ page }) => {
  await page.goto("/storm-damage");
  const slider = page.getByRole("slider");
  await slider.focus();
  const before = Number(await slider.inputValue());
  for (let i = 0; i < 5; i++) await page.keyboard.press("ArrowRight");
  expect(Number(await slider.inputValue())).toBeGreaterThan(before);
  await page.keyboard.press("Home");
  expect(await slider.inputValue()).toBe(await slider.getAttribute("min"));
});

test("the ZIP code check answers yes, not sure, and nothing for half a code", async ({ page }) => {
  await page.goto("/service-area");
  const zip = page.getByLabel("Is your roof in our area?");
  await zip.pressSequentially("4305");
  await expect(page.getByText("Type five digits.")).toBeVisible();
  await zip.pressSequentially("4");
  await expect(page.getByText(/New Albany/).filter({ has: page.locator("xpath=self::p | self::output") }).first()).toBeVisible();
  await zip.fill("90210");
  await expect(page.getByText(/outside/i)).toBeVisible();
});

test("people who prefer less motion see the finished roof and a normal list", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  for (const name of ["Boards", "Underlayment", "Ridge"]) await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
});

test("the roof builds up while scrolling, and its text stays readable", async ({ page }) => {
  await page.goto("/roof-replacement");
  const layers = page.locator(".layers"), falling = page.locator(".layer-falling").nth(3);
  await layers.scrollIntoViewIfNeeded();
  const early = await falling.evaluate((e) => getComputedStyle(e).opacity);
  await page.getByRole("heading", { name: "Ridge", exact: true }).scrollIntoViewIfNeeded();
  await expect.poll(() => falling.evaluate((e) => getComputedStyle(e).transform)).toMatch(/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
  expect(Number(early)).toBeLessThan(1);
  const { violations } = await new AxeBuilder({ page }).include(".layers").analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
});
