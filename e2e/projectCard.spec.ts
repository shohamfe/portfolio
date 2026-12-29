import { expect, test } from "@playwright/test";

const EXTERNAL_LINKS = [
  { name: "Live Demo for Aura Cloud", host: "aura-cloud.shoham-fe.dev" },
  { name: "Source Code for Aura Cloud", host: "github.com" },
];

test.beforeEach(async ({ context, page }) => {
  await context.route(
    (url) => url.hostname !== "localhost",
    (route) => route.fulfill({ body: "" }),
  );
  await page.goto("/case-study");
});

for (const { name, host } of EXTERNAL_LINKS) {
  test(`"${name}" opens its own page`, async ({ page }) => {
    const popupPromise = page.waitForEvent("popup", { timeout: 5000 });
    await page.getByRole("link", { name }).click({ timeout: 5000 });

    const popup = await popupPromise;
    await expect(popup).toHaveURL(new RegExp(host));
    await expect(page).toHaveURL("/case-study");
  });
}

test("a click on the card's text opens the case study", async ({ page }) => {
  const title = page.getByText("Aura Cloud", { exact: true });
  await title.scrollIntoViewIfNeeded();
  const titleBox = await title.boundingBox();
  if (!titleBox) throw new Error("The card is not rendered");

  await page.mouse.click(titleBox.x + 5, titleBox.y + 5);

  await expect(page).toHaveURL(/\/case-study\/aura-cloud$/);
});
