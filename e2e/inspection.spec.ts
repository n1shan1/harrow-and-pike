import { expect, test, type Page } from "@playwright/test";

type Lead = { name: string; count: number; form: string; service: string; urgency: string; address: string; phone: string };
const leads = async (name: string) => ((await (await fetch("http://localhost:3127")).json()) as Lead[]).filter((l) => l.name === name);
const heading = (page: Page, name: string) => page.getByRole("heading", { level: 2, name });

async function roof(page: Page) {
  await page.getByRole("radio", { name: /Storm damage/ }).check();
  await page.getByRole("radio", { name: /In the next two weeks/ }).check();
  await page.getByRole("button", { name: "Continue to the address" }).click();
}
async function address(page: Page) {
  await page.getByLabel("Street and house number").fill("1210 Hollis Ave");
  await page.getByLabel("City or town").fill("Columbus");
  await page.getByLabel("ZIP code").fill("43215");
  await page.getByRole("button", { name: "Continue to your details" }).click();
}
async function person(page: Page, name: string) {
  await page.getByLabel("Your name").fill(name);
  await page.getByLabel("Phone", { exact: true }).fill("(614) 555-0177");
  await page.getByRole("checkbox").check();
}

test("a request goes from the home page to the dashboard link", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/");
  const form = page.locator("form.request");
  await form.getByRole("radio", { name: /A leak or a repair/ }).check();
  await form.getByRole("radio", { name: /Water is coming in now/ }).check();
  await form.getByRole("button", { name: "Continue to the address" }).click();
  await expect(heading(page, "Where is the roof?")).toBeVisible();
  await address(page);
  await expect(heading(page, "How do we reach you?")).toBeFocused();
  await person(page, "Dorothy Vance");
  await page.getByRole("button", { name: "Request the inspection" }).click();
  await expect(page.getByRole("heading", { name: "Thank you, Dorothy. Your request is in." })).toBeFocused();
  await expect(page.getByRole("link", { name: "See it in the owner’s dashboard" })).toHaveAttribute("href", /^https:\/\/dashboard\.example\.com\/\?request=[0-9a-f-]{36}$/);
  expect(await leads("Dorothy Vance")).toMatchObject([{ count: 1, service: "Leak repair", urgency: "emergency", address: "1210 Hollis Ave, Columbus, OH 43215", phone: "+16145550177" }]);
});

test("missing answers are named on their own screen, and the first one gets the focus", async ({ page }) => {
  await page.goto("/inspection");
  await page.getByRole("button", { name: "Continue to the address" }).click();
  await expect(page.getByText("Choose what you need.")).toBeVisible();
  await expect(page.getByText("Choose how soon you need us.")).toBeVisible();
  await roof(page);
  await page.getByRole("button", { name: "Continue to your details" }).click();
  await expect(page.getByLabel("Street and house number")).toBeFocused();
  await expect(page.getByText("Enter a 5-digit ZIP code.")).toBeVisible();
  await address(page);
  await page.getByRole("button", { name: "Request the inspection" }).click();
  await expect(page.getByText("Enter your name.")).toBeVisible();
  await expect(page.getByText("Tick this box so that we may contact you.")).toBeVisible();
  await page.getByLabel("Your name").fill("M");
  await expect(page.getByText("Enter your name.")).toBeHidden();
  expect(await leads("M")).toEqual([]);
});

test("Back, the browser's back button and a reload keep every answer", async ({ page }) => {
  await page.goto("/inspection");
  await roof(page);
  await address(page);
  await page.getByLabel("Your name").fill("Maeve Collins");
  await page.getByRole("button", { name: "Back" }).click();
  await expect(page.getByLabel("City or town")).toHaveValue("Columbus");
  await page.goBack();
  await expect(heading(page, "How do we reach you?")).toBeVisible();
  await page.goBack();
  await expect(heading(page, "Where is the roof?")).toBeVisible();
  await page.goBack();
  await expect(page.getByRole("radio", { name: /Storm damage/ })).toBeChecked();
  await page.goForward();
  await page.goForward();
  await page.reload();
  await expect(page.getByLabel("Your name")).toHaveValue("Maeve Collins");
});

test("Enter moves on, and clicking twice sends one request", async ({ page }) => {
  await page.goto("/inspection?service=storm");
  await page.getByRole("radio", { name: /No rush/ }).check();
  await page.keyboard.press("Enter");
  await address(page);
  await person(page, "Andre Whitlock");
  await page.getByRole("button", { name: "Request the inspection" }).dblclick();
  await expect(page.getByRole("heading", { name: /Your request is in/ })).toBeVisible();
  expect(await leads("Andre Whitlock")).toMatchObject([{ count: 1, urgency: "flexible" }]);
});

test("a failure is honest, keeps the answers, and the second try works", async ({ page }) => {
  await page.goto("/inspection");
  await roof(page);
  await address(page);
  await person(page, "Broken Once");
  await page.getByRole("button", { name: "Request the inspection" }).click();
  await expect(page.locator("form").getByRole("alert")).toContainText("Your request wasn’t saved.");
  await expect(page.getByLabel("Your name")).toHaveValue("Broken Once");
  await expect(page.getByRole("checkbox")).toBeChecked();
  await page.getByRole("button", { name: "Request the inspection" }).click();
  await expect(page.getByRole("heading", { name: /Your request is in/ })).toBeVisible();
  expect(await leads("Broken Once")).toMatchObject([{ count: 1 }]);
});

test("a visitor who came from their own dashboard sends to that dashboard", async ({ page }) => {
  await page.goto("/inspection?office=22222222-2222-4222-8222-222222222222");
  await roof(page);
  await address(page);
  await person(page, "Priya Raman");
  await page.getByRole("button", { name: "Request the inspection" }).click();
  await expect(page.getByRole("link", { name: "See it in the owner’s dashboard" })).toHaveAttribute("href", "https://dashboard.example.com/today");
  expect(await leads("Priya Raman")).toMatchObject([{ form: "22222222-2222-4222-8222-222222222222" }]);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("the form is one page, checks the answers and sends", async ({ page }) => {
    await page.goto("/inspection");
    await page.getByRole("radio", { name: /A new roof/ }).check();
    await page.getByRole("radio", { name: /No rush/ }).check();
    await page.getByLabel("Street and house number").fill("37 Fennel Ct");
    await page.getByLabel("City or town").fill("Dublin");
    await page.getByLabel("ZIP code").fill("4301");
    await person(page, "Neil Stratton");
    await page.getByRole("button", { name: "Request the inspection" }).filter({ visible: true }).click();
    await expect(page.getByText("Enter a 5-digit ZIP code.")).toBeVisible();
    await expect(page.getByLabel("Your name")).toHaveValue("Neil Stratton");
    await page.getByLabel("ZIP code").fill("43017");
    await page.getByRole("button", { name: "Request the inspection" }).filter({ visible: true }).click();
    await expect(page.getByRole("heading", { name: /Your request is in/ })).toBeVisible();
    expect(await leads("Neil Stratton")).toMatchObject([{ count: 1, service: "Roof replacement" }]);
  });
});
