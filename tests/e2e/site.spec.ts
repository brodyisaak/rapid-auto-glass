import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { features } from "@/config/features";
import { publicRoutes } from "@/config/routes";
import { compileRedirects } from "@/lib/seo/redirects";

test("home exposes approved services and conversion paths", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Rapid Auto Glass/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/damaged vehicle glass/i);
  await expect(page.getByRole("link", { name: /Request appointment/i }).first()).toHaveAttribute("href", "/book");
  await expect(page.locator('a[href="tel:+16045404527"]').first()).toBeVisible();
  await expect(page.locator('a[href*="adas-calibration"], a[href*="mobile-auto-glass"], a[href*="courtesy-cars"], a[href*="fleet-commercial"], a[href="/warranty"]')).toHaveCount(0);
});

test("booking request succeeds only after durable local acceptance", async ({ page }) => {
  await page.goto("/book?service=windshield-chip-repair&insurance=icbc");
  await page.getByLabel(/^Name/).fill("Browser Test");
  await page.getByLabel(/^Phone/).fill("604-555-0199");
  await page.getByRole("button", { name: /Continue to vehicle details/ }).click();

  await page.getByLabel(/^Year/).fill("2022");
  await page.getByLabel(/^Make/).fill("Honda");
  await page.getByLabel(/^Model/).fill("Civic");
  await page.getByLabel(/Which glass/).selectOption("windshield");
  await page.getByLabel(/What can you see/).fill("Small chip near the passenger side.");
  await page.getByRole("button", { name: /Continue to claim path/ }).click();

  await expect(page.getByLabel(/Service, if known/)).toHaveValue("windshield-chip-repair");
  await expect(page.getByLabel(/Insurance or payment path/)).toHaveValue("icbc");
  await page.getByRole("button", { name: /Continue to timing/ }).click();
  await page.getByLabel(/I have read the privacy notice/).check();
  await page.waitForTimeout(2_600);
  await page.getByRole("button", { name: /Send appointment request/ }).click();

  await expect(page).toHaveURL(/\/thank-you$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Your request has been received.");
  await expect(page.getByText(/not an appointment/i)).toBeVisible();
});

test("server rejection preserves values and moves focus to the summary", async ({ page }) => {
  await page.goto("/book");
  await page.getByLabel(/^Name/).fill("Browser Test");
  await page.getByLabel(/^Phone/).fill("604-555-0199");
  await page.locator('input[name="companyWebsite"]').fill("https://spam.invalid");
  await page.locator('form').evaluate((form: HTMLFormElement) => {
    form.noValidate = true;
    form.requestSubmit();
  });
  const summary = page.locator(".error-summary");
  await expect(summary).toBeVisible();
  await expect(summary).toBeFocused();
  await expect(page.getByLabel(/^Name/)).toHaveValue("Browser Test");
});

test("the basic no-JavaScript form remains submittable", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/book");
  await page.getByLabel(/^Name/).fill("No Script Test");
  await page.getByLabel(/^Phone/).fill("604-555-0188");
  await page.getByLabel(/^Year/).fill("2020");
  await page.getByLabel(/^Make/).fill("Toyota");
  await page.getByLabel(/^Model/).fill("Corolla");
  await page.getByLabel(/Which glass/).selectOption("windshield");
  await page.getByLabel(/What can you see/).fill("A chip near the centre of the glass.");
  await page.getByLabel(/Service, if known/).selectOption("windshield-chip-repair");
  await page.getByLabel(/Insurance or payment path/).selectOption("not-sure");
  await page.getByLabel(/I have read the privacy notice/).check();
  const submit = page.getByRole("button", { name: /Send appointment request/ });
  await submit.focus();
  await Promise.all([
    page.waitForURL(/\/thank-you$/),
    submit.press("Enter"),
  ]);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Your request has been received.");
  await context.close();
});

test("legacy status contract uses one-hop 301 and reviewed 410", async ({ request }) => {
  const moved = await request.get("/about-us", { maxRedirects: 0 });
  expect(moved.status()).toBe(301);
  expect(moved.headers().location).toBe("/about");

  const gone = await request.get("/franchise-opportunity", { maxRedirects: 0 });
  expect(gone.status()).toBe(410);
  expect(await gone.text()).toContain("no longer available");
});

test("every redirect row returns its compiled one-hop status and a live destination", async ({ request }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "full redirect crawl runs once");
  const csv = readFileSync(join(process.cwd(), "seo/redirect-map.csv"), "utf8");
  const compiled = compileRedirects(csv, features, publicRoutes.map((route) => route.path));

  for (const source of compiled.gone) {
    const response = await request.get(source, { maxRedirects: 0 });
    expect(response.status(), source).toBe(410);
  }

  for (const redirect of compiled.redirects) {
    const response = await request.get(redirect.source, { maxRedirects: 0 });
    expect(response.status(), redirect.source).toBe(301);
    expect(response.headers().location, redirect.source).toBe(redirect.destination);
    const destination = await request.get(redirect.destination, { maxRedirects: 0 });
    expect(destination.status(), `${redirect.source} -> ${redirect.destination}`).toBe(200);
  }
});

test("withheld legacy paths resolve to safe fallbacks and unknown routes return 404", async ({ request }) => {
  const adasRoute = await request.get("/services/adas-calibration", { maxRedirects: 0 });
  expect(adasRoute.status()).toBe(404);

  const legacyCalibration = await request.get("/calibration", { maxRedirects: 0 });
  expect(legacyCalibration.status()).toBe(301);
  expect(legacyCalibration.headers().location).toBe("/services/windshield-replacement");

  const warranty = await request.get("/warranty", { maxRedirects: 0 });
  expect(warranty.status()).toBe(301);
  expect(warranty.headers().location).toBe("/faq");

  const unknown = await request.get("/not-a-real-page", { maxRedirects: 0 });
  expect(unknown.status()).toBe(404);
});

test("representative pages have no automated serious accessibility violations", async ({ page }) => {
  for (const path of ["/", "/services/windshield-replacement", "/book"]) {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    expect(results.violations.filter((violation) => ["serious", "critical"].includes(violation.impact ?? ""))).toEqual([]);
  }
});

test("all approved routes, internal links, canonicals and JSON-LD are crawlable", async ({ request }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "full route crawl runs once");
  const internalPaths = new Set<string>();

  for (const route of publicRoutes) {
    const response = await request.get(route.path, { maxRedirects: 0 });
    expect(response.status(), route.path).toBe(200);
    const html = await response.text();

    for (const match of html.matchAll(/href="([^"]+)"/g)) {
      const href = match[1];
      if (href.startsWith("/") && !href.startsWith("//")) {
        internalPaths.add(new URL(href, "http://local.test").pathname);
      }
    }

    for (const match of html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      expect(() => JSON.parse(match[1]), `${route.path} JSON-LD`).not.toThrow();
    }

    if (route.id !== "thank-you") {
      expect(html, `${route.path} canonical`).toContain(`href="https://rapidautoglass.com${route.path === "/" ? "" : route.path}"`);
    }
  }

  for (const path of internalPaths) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), `internal link ${path}`).toBe(200);
  }
});

test("mobile navigation exposes the approved menu", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "mobile project only");
  await page.goto("/");
  await page.locator('summary[aria-label="Open site menu"]').click();
  const mobileNavigation = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(mobileNavigation).toBeVisible();
  await expect(mobileNavigation.getByRole("link", { name: "Contact", exact: true })).toBeVisible();
});
