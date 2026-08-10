import { describe, expect, it } from "vitest";
import nextConfig from "@/next.config";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { publicRoutes } from "@/config/routes";

describe("platform contract", () => {
  it("emits only canonical, approved sitemap URLs", () => {
    const entries = sitemap();
    expect(entries).toHaveLength(25);
    for (const entry of entries) {
      expect(entry.url).toMatch(/^https:\/\/rapidautoglass\.com\//);
      expect(entry.url).not.toMatch(/thank-you|adas-calibration|mobile-auto-glass|pickup-dropoff|courtesy-cars|fleet-commercial|warranty/);
    }
  });

  it("allows search crawlers while excluding APIs", () => {
    const result = robots();
    expect(JSON.stringify(result)).toContain("OAI-SearchBot");
    expect(JSON.stringify(result)).toContain("/api/");
  });

  it("emits literal 301 redirect records with public destinations", async () => {
    const redirects = await nextConfig.redirects!();
    expect(redirects).toHaveLength(127);
    for (const redirect of redirects) {
      expect(redirect.statusCode).toBe(301);
      expect(publicRoutes.some((route) => route.path === redirect.destination)).toBe(true);
    }
  });

  it("ships a strict non-development CSP and baseline headers", async () => {
    const records = await nextConfig.headers!();
    const headers = Object.fromEntries(records[0].headers.map((header) => [header.key, header.value]));
    expect(headers["Content-Security-Policy"]).toContain("frame-ancestors 'none'");
    expect(headers["Content-Security-Policy"]).not.toContain("unsafe-eval");
    expect(headers["Content-Security-Policy"]).not.toContain("unsafe-inline");
    expect(headers["X-Content-Type-Options"]).toBe("nosniff");
  });
});
