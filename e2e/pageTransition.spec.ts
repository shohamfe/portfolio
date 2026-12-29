import { devices, expect, test, type Page } from "@playwright/test";

const PROJECT_TITLE_GROUP =
  "::view-transition-group(project-title-procurement-planning-system)";

const animatedPseudoElements = (page: Page) =>
  page.evaluate(
    () =>
      new Promise<string[]>((resolve) => {
        const start = document.startViewTransition.bind(document);

        document.startViewTransition = (options) => {
          const transition = start(options);

          void transition.ready.then(() =>
            resolve(
              document.getAnimations().flatMap(({ effect }) => {
                const pseudoElement =
                  effect instanceof KeyframeEffect && effect.pseudoElement;
                return pseudoElement ? [pseudoElement] : [];
              }),
            ),
          );

          return transition;
        };

        document
          .querySelector<HTMLAnchorElement>(
            'a[href="/case-study/procurement-planning-system"]',
          )
          ?.click();
      }),
  );

test.beforeEach(async ({ page }) => {
  await page.route(/googletagmanager|google-analytics/, (route) =>
    route.abort(),
  );
});

test("a project's title travels to its case study", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  expect(await animatedPseudoElements(page)).toContain(PROJECT_TITLE_GROUP);
  await expect(page).toHaveURL(/\/case-study\/procurement-planning-system$/);
});

test.describe("on a phone", () => {
  test.use({ viewport: devices["iPhone 13"].viewport });

  test("the nav stays in place while the page changes", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    const pseudoElements = await animatedPseudoElements(page);

    expect(pseudoElements).toContain(PROJECT_TITLE_GROUP);
    expect(pseudoElements).toContain("::view-transition-new(mobile-nav)");
  });
});
