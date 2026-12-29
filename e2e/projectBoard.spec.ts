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

test("the canvas stretches past its edge and springs back", async ({
  page,
}) => {
  const folder = page.getByRole("link", { name: FOLDER_NAME });
  const folderLeft = async () => (await folder.boundingBox())?.x ?? 0;
  const before = await folder.boundingBox();
  if (!before) throw new Error("The folder is not rendered");

  const spotAboveFolder = { x: before.x + 5, y: before.y - 40 };
  await page.mouse.move(spotAboveFolder.x, spotAboveFolder.y);
  await page.mouse.down();
  await page.mouse.move(5, spotAboveFolder.y, { steps: 20 });
  const stretchedLeft = await folderLeft();
  expect(stretchedLeft).toBeLessThan(before.x);

  await page.mouse.up();
  await expect.poll(folderLeft).toBeGreaterThan(stretchedLeft);
  expect(await folderLeft()).toBeLessThan(before.x);
});

test("a project folder dropped under the intro can be panned back", async ({
  page,
}) => {
  const folder = page.getByRole("link", { name: FOLDER_NAME });
  const before = await folder.boundingBox();
  if (!before) throw new Error("The folder is not rendered");

  await folder.hover();
  await page.mouse.down();
  await page.mouse.move(5, before.y + 50, { steps: 8 });
  await page.mouse.up();

  await page.mouse.move(before.x + 40, before.y + 60);
  await page.mouse.down();
  await page.mouse.move(before.x + 700, before.y + 60, { steps: 20 });
  await page.mouse.up();

  await expect
    .poll(async () => (await folder.boundingBox())?.x)
    .toBeGreaterThan(before.x - 50);
});
