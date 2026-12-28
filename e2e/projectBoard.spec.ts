import { expect, test } from "@playwright/test";

const FOLDER_NAME = /Procurement Planning System/;

test.beforeEach(async ({ page }) => {
  await page.route(/googletagmanager|google-analytics/, (route) =>
    route.abort(),
  );
  await page.goto("/");
});

test("clicking a project folder opens its case study", async ({ page }) => {
  await page.getByRole("link", { name: FOLDER_NAME }).click();

  await expect(page).toHaveURL(/\/case-study\/procurement-planning-system$/);
});

test("dragging a project folder moves it without navigating", async ({
  page,
}) => {
  const folder = page.getByRole("link", { name: FOLDER_NAME });
  await expect(page.getByText("Drag me around", { exact: true })).toBeVisible();

  const before = await folder.boundingBox();
  if (!before) throw new Error("The folder is not rendered");

  await folder.hover();
  await page.mouse.down();
  await page.mouse.move(before.x + 40, before.y + 40, { steps: 8 });
  await page.mouse.up();

  await expect
    .poll(async () => (await folder.boundingBox())?.x)
    .not.toBe(before.x);
  await expect(page).toHaveURL("/");
  await expect(page.getByText("Drag me around", { exact: true })).toBeHidden();

  await folder.press("Enter");
  await expect(page).toHaveURL(/\/case-study\/procurement-planning-system$/);
});

test("a project folder cannot be dragged under the intro", async ({ page }) => {
  const folder = page.getByRole("link", { name: FOLDER_NAME });
  const board = page.getByRole("region", { name: "Selected Work" });

  await folder.hover();
  await page.mouse.down();
  await page.mouse.move(5, 400, { steps: 8 });
  await page.mouse.up();

  const folderLeft = (await folder.boundingBox())?.x ?? 0;
  const listLeft = (await board.getByRole("list").boundingBox())?.x ?? 0;
  expect(folderLeft).toBeGreaterThanOrEqual(listLeft - 1);
});
