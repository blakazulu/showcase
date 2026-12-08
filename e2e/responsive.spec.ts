import { test, expect } from "@playwright/test";

test.describe("home responsiveness", () => {
  test("no horizontal overflow", async ({ page }) => {
    await page.goto("/");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test("hero headline and navigation are visible", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /real products/i })).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Primary" })).toBeVisible();
  });

  test("renders all 21 projects in the archive", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("project-list").locator("article")).toHaveCount(21);
  });

  test("category filter narrows the archive and All restores it", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Extension", exact: true }).click();
    await expect(page.getByTestId("project-list").locator("article")).toHaveCount(1);
    await page.getByRole("button", { name: "All", exact: true }).click();
    await expect(page.getByTestId("project-list").locator("article")).toHaveCount(21);
  });

  test("search narrows the archive live", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("searchbox", { name: /search projects/i }).fill("Avalonia");
    await expect(page.getByTestId("project-list").locator("article")).toHaveCount(1);
    await expect(page.getByTestId("project-list")).toContainText("Prism");
  });

  test("first row starts open and rows behave as a single-open accordion", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("details[open]")).toHaveCount(1);
    const closedSummary = page.locator("article:not(:has(details[open])) summary").first();
    await closedSummary.click();
    await expect(page.locator("details[open]")).toHaveCount(1);
  });
});

test("detail page renders cleanly and has no overflow", async ({ page }) => {
  await page.goto("/projects/cycle/");
  await expect(page.getByRole("heading", { name: /CYCLE/i })).toBeVisible();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  expect(overflow).toBeLessThanOrEqual(1);
});

test("Flagship Findra showcase links to its detail page", async ({ page }) => {
  await page.goto("/");
  await page.locator("#work").getByRole("link", { name: "Findra", exact: true }).click();
  await expect(page).toHaveURL(/\/projects\/findra\/?$/);
  await expect(page.getByRole("heading", { name: "Findra" })).toBeVisible();
  await expect(page.getByRole("link", { name: /visit live/i })).toHaveAttribute(
    "href",
    "https://findra-search.netlify.app/"
  );
});
