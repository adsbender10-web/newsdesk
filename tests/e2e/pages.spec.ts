import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const routes = [
  "/",
  "/india",
  "/opinion",
  "/latest",
  "/latest/page/2",
  "/topic/zorvani-water",
  "/story/kestrapur-metro-first-line-opens",
  "/story/orvakonda-school-meals-audit",
  "/story/sponsored-meadowlark-home-solar",
  "/story/photos-zorvani-morning",
  "/live/coastal-league-final-live",
  "/video",
  "/video/video-salt-pan-workers",
  "/author/anika-verrell",
  "/search",
  "/search?q=metro",
  "/saved",
  "/newsletter",
  "/newsletter/confirm",
  "/newsletter/unsubscribe",
  "/login",
  "/signup",
  "/about",
  "/contact",
  "/corrections",
  "/editorial-policy",
  "/grievance",
  "/privacy",
  "/terms",
];

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  return errors;
}

for (const route of routes) {
  test(`${route} renders, fits the screen and passes automated accessibility checks`, async ({ page }) => {
    const errors = collectErrors(page);
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, "horizontal scroll").toBeLessThanOrEqual(0);

    for (const colorScheme of ["light", "dark"] as const) {
      await page.emulateMedia({ colorScheme });
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(
        violations.map((v) => `${colorScheme} ${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3)}`),
      ).toEqual([]);
    }
    expect(errors).toEqual([]);
  });
}

for (const route of ["/nope", "/story/nope", "/story/coastal-league-final-live", "/topic/nope", "/latest/page/9"]) {
  test(`${route} is a 404`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  });
}

test("a story can be saved, listed and removed", async ({ page }) => {
  await page.goto("/story/kestrapur-metro-first-line-opens");
  await page.getByRole("button", { name: "Save story" }).click();
  await expect(page.getByRole("button", { name: "Saved" })).toHaveAttribute("aria-pressed", "true");
  await page.goto("/saved");
  await expect(page.getByRole("link", { name: /Kestrapur opens first metro line/ })).toBeVisible();
  await page.getByRole("button", { name: /^Remove/ }).click();
  await expect(page.getByText("Nothing saved yet.")).toBeVisible();
});

test("the theme choice survives a reload", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.getByRole("button", { name: "Dark theme" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("button", { name: "Light theme" })).toBeVisible();
});

test("search works from the form", async ({ page }) => {
  await page.goto("/search");
  await page.getByLabel("Search for").fill("tenancy");
  await page.getByRole("button", { name: "Search" }).click();
  await expect(page.getByRole("status")).toContainText("for “tenancy”");
  await expect(page.getByRole("link", { name: /tenancy bill/i }).first()).toBeVisible();
});

for (const route of ["/", "/india", "/story/photos-zorvani-morning"]) {
  test(`every image on ${route} loads`, async ({ page }) => {
    await page.goto(route);
    for (const image of await page.locator("img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth)).toBeTruthy();
    }
  });
}

test("preview keeps search engines out", async ({ page, request }) => {
  await page.goto("/story/kestrapur-metro-first-line-opens");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
});
