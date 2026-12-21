import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const publicRoutes = [
  "/",
  "/explore/",
  "/series/",
  "/series/quran-stories/",
  "/watch/allahs-blessing-iron/",
  "/shorts/",
  "/library/",
  "/library/iron-quran-and-creation/",
  "/studio/",
  "/studio/visual-interpretation/",
  "/our-process/",
  "/editorial-standards/",
  "/corrections/",
  "/about/",
  "/privacy/",
];

test("public routes render", async ({ page }) => {
  for (const route of publicRoutes) {
    const response = await page.goto(route);
    expect(response?.ok(), route).toBeTruthy();
    await expect(page.locator("h1")).toBeVisible();
  }
});

test("draft series stay unpublished", async ({ page }) => {
  const response = await page.goto("/series/messages-from-makkah/");
  expect(response?.status()).toBe(404);
});

test("navigation and search work", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "প্রধান নেভিগেশন" })
    .getByRole("link", { name: "ভিডিও" })
    .click();
  await expect(page).toHaveURL(/\/explore\/?$/);
  await page.getByLabel("শিরোনাম বা বিষয় খুঁজুন").fill("রজব");
  await expect(page.getByText("রজব মাসের ফজিলত ও করণীয়")).toBeVisible();
  await page.getByLabel("শিরোনাম বা বিষয় খুঁজুন").fill("zzzz-no-match");
  await expect(page.getByText("এই খোঁজে কোনো প্রকাশিত কাজ পাওয়া যায়নি")).toBeVisible();
});

test("series filter works", async ({ page }) => {
  await page.goto("/explore/");
  await page.getByLabel("সিরিজ").selectOption("islamic-months");
  await expect(page.getByText("রজব মাসের ফজিলত ও করণীয়")).toBeVisible();
  await expect(page.getByText("আল্লাহর নিয়ামত — লোহা")).toHaveCount(0);
});

test("video facade loads on click", async ({ page }) => {
  await page.goto("/watch/allahs-blessing-iron/");
  await expect(page.locator("iframe")).toHaveCount(0);
  await page.getByRole("button", { name: "ভিডিও চালান" }).click();
  await expect(page.locator("iframe")).toHaveCount(1);
});

test("related shorts appear on the Rajab episode", async ({ page }) => {
  await page.goto("/watch/virtues-of-rajab/");
  await expect(page.getByRole("heading", { name: "সম্পর্কিত Shorts" })).toBeVisible();
});

test("markdown article renders", async ({ page }) => {
  await page.goto("/library/iron-quran-and-creation/");
  await expect(page.getByRole("heading", { name: "কুরআনে লোহার উল্লেখ" })).toBeVisible();
});

test("mobile menu opens", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "মেনু খুলুন" }).click();
  await expect(page.getByRole("navigation", { name: "মোবাইল নেভিগেশন" })).toBeVisible();
});

test("carousel controls are keyboard reachable", async ({ page }) => {
  await page.goto("/");
  const next = page.getByRole("button", { name: "সর্বশেষ প্রকাশনা — পরেরগুলো" });
  await next.focus();
  await expect(next).toBeFocused();
});

test("homepage has no horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  );
  expect(overflow).toBeFalsy();
});

test("homepage has no console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  expect(errors).toEqual([]);
});

test("homepage accessibility scan", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
});
