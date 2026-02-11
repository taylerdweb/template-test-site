import { test, expect } from "@playwright/test";

test.describe("Smoke", () => {
  test("root redirects to default locale (sv)", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/sv(\/|$)/);
  });

  test("home page loads and has main content (sv)", async ({ page }) => {
    await page.goto("/sv");
    await expect(page).toHaveTitle(/Agency Template/);
    const main = page.getByRole("main", { name: "" });
    await expect(main).toBeVisible();
    await expect(main.locator("h1").first()).toHaveText("Build something great");
  });

  test("en locale works", async ({ page }) => {
    await page.goto("/en");
    await expect(page).toHaveURL(/\/en(\/|$)/);
    const main = page.getByRole("main", { name: "" });
    await expect(main).toBeVisible();
    await expect(main.locator("h1").first()).toHaveText("Build something great");
  });

  test("navigation preserves locale", async ({ page }) => {
    await page.goto("/sv");
    await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Funktioner" }).click();
    await expect(page).toHaveURL(/\/sv\/features/);
    await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Hem" }).click();
    await expect(page).toHaveURL(/\/sv(\/|$)/);
  });

  test("skip link focuses main content", async ({ page }) => {
    await page.goto("/sv");
    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Skip to main content" });
    await expect(skipLink).toBeFocused();
    await skipLink.click();
    await expect(page.locator("#main-content")).toBeFocused();
  });

  test("navigate to pricing", async ({ page }) => {
    await page.goto("/sv");
    await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Priser" }).click();
    await expect(page).toHaveURL(/\/sv\/pricing/);
    await expect(page.getByRole("main")).toBeVisible();
  });

  test("sitemap responds", async ({ request }) => {
    const res = await request.get("/sitemap.xml");
    expect(res.ok()).toBe(true);
    const text = await res.text();
    expect(text).toContain("<?xml");
    expect(text).toMatch(/\/sv/);
    expect(text).toMatch(/\/en/);
  });

  test("robots.txt responds", async ({ request }) => {
    const res = await request.get("/robots.txt");
    expect(res.ok()).toBe(true);
    const text = await res.text();
    expect(text).toMatch(/sitemap/i);
    expect(text).toMatch(/allow|disallow/i);
  });
});
