import { expect, test } from "@playwright/test";

const PAGES_WITH_HINT = ["/", "/resume"];

const HINT_TEXT = "Drag me around";

test.beforeEach(async ({ page }) => {
  await page.route(/googletagmanager|google-analytics/, (route) =>
    route.abort(),
  );
});

for (const path of PAGES_WITH_HINT) {
  test.describe(`first visit to ${path}`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(path);
      await expect(page.getByText(HINT_TEXT, { exact: true })).toBeVisible();
    });

    test("leaves the navigation clickable", async ({ page }) => {
      await page.getByRole("link", { name: "Case Study", exact: true }).click();

      await expect(page).toHaveURL(/\/case-study$/);
    });

    test("dismisses the hint for good on Escape", async ({ page }) => {
      const hint = page.getByText(HINT_TEXT, { exact: true });

      await page.keyboard.press("Escape");
      await expect(hint).toBeHidden();

      await page.reload();
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(hint).toBeHidden();
    });
  });
}

test("still shows the image when the canvas chunk fails to load", async ({
  page,
}) => {
  await page.route(/_next\/static\/.*\.js/, async (route) => {
    const response = await route.fetch();
    const script = await response.text();
    const isCanvasChunk = script.includes("WebGLRenderer");
    await (isCanvasChunk ? route.abort() : route.fulfill({ response }));
  });
  await page.goto("/case-study/procurement-planning-system");
  await page
    .getByRole("button", { name: /full size/ })
    .first()
    .click();

  await expect(page.getByRole("dialog").getByRole("img")).toBeVisible();
  await expect(page.getByRole("dialog").locator("canvas")).toHaveCount(0);
});

test("still shows the image without WebGL", async ({ page }) => {
  await page.addInitScript(() => {
    Reflect.deleteProperty(window, "WebGL2RenderingContext");
  });
  await page.goto("/case-study/procurement-planning-system");
  await page
    .getByRole("button", { name: /full size/ })
    .first()
    .click();

  await expect(page.getByRole("dialog").getByRole("img")).toBeVisible();
  await expect(page.getByRole("dialog").locator("canvas")).toHaveCount(0);
});

test("opens a case study image in the gallery", async ({ page }) => {
  await page.goto("/case-study/procurement-planning-system");
  await page
    .getByRole("button", { name: /full size/ })
    .first()
    .click();

  await expect(page.getByRole("dialog").locator("canvas")).toBeVisible();
});

test("closes the gallery on a click beside the image but not on it", async ({
  page,
}) => {
  await page.goto("/case-study/procurement-planning-system");
  await page
    .getByRole("button", { name: /full size/ })
    .first()
    .click();
  const dialog = page.getByRole("dialog");
  const canvas = dialog.locator("canvas");
  await expect(canvas).toBeVisible();

  await canvas.click();
  await expect(dialog).toBeVisible();

  await canvas.click({ position: { x: 300, y: 4 } });
  await expect(dialog).toBeHidden();
});

for (const mediaFile of ["main.png", "dashboard.mp4"]) {
  test(`opens ${mediaFile} without fetching it again`, async ({ page }) => {
    await page.goto("/case-study/procurement-planning-system", {
      waitUntil: "networkidle",
    });
    const requestsAfterOpen: string[] = [];
    page.on("request", (request) => requestsAfterOpen.push(request.url()));
    const buttonIndex = mediaFile === "main.png" ? 0 : 1;
    await page
      .getByRole("button", { name: /full size/ })
      .nth(buttonIndex)
      .click();

    await expect(page.getByRole("dialog").locator("canvas")).toBeVisible();
    const repeatedRequests = requestsAfterOpen.filter(
      (url) =>
        url.startsWith("http") &&
        (url.includes(mediaFile) || url.endsWith(".js")),
    );
    expect(repeatedRequests).toEqual([]);
  });
}
