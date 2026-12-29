import { devices, expect, test, type Page } from "@playwright/test";

test.use({
  viewport: devices["iPhone 13"].viewport,
  hasTouch: true,
  isMobile: true,
});

const sheetTitle = (page: Page) =>
  page.getByRole("heading", { name: "Tech Stack" });

test.beforeEach(async ({ page }) => {
  await page.route(/googletagmanager|google-analytics/, (route) =>
    route.abort(),
  );
  await page.goto("/");
  await page.getByRole("button", { name: "Expand Tech Stack" }).tap();
  await expect(
    page.getByRole("button", { name: "Collapse Tech Stack" }),
  ).toBeVisible();
});

test("dragging the sheet by its title closes it", async ({ page }) => {
  await expect
    .poll(async () => (await sheetTitle(page).boundingBox())?.y)
    .toBeLessThan(100);
  const title = await sheetTitle(page).boundingBox();
  if (!title) throw new Error("The sheet title is not rendered");

  await page.mouse.move(title.x + 20, title.y + 10);
  await page.mouse.down();
  await page.mouse.move(title.x + 20, title.y + 300, { steps: 8 });
  await page.mouse.up();

  await expect(
    page.getByRole("button", { name: "Expand Tech Stack" }),
  ).toBeVisible();
});

test("tapping the sheet's title closes it", async ({ page }) => {
  await sheetTitle(page).tap();

  await expect(
    page.getByRole("button", { name: "Expand Tech Stack" }),
  ).toBeVisible();
});

test("tapping outside the sheet closes it", async ({ page }) => {
  await page.touchscreen.tap(200, 6);

  await expect(
    page.getByRole("button", { name: "Expand Tech Stack" }),
  ).toBeVisible();
});
