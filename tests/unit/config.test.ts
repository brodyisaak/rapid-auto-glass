import { describe, expect, it } from "vitest";
import { business } from "@/config/business";
import { featureKeys, features } from "@/config/features";
import { publicRoutes, routeRegistry, sitemapRoutes } from "@/config/routes";
import { homeContent, pageContent } from "@/content/pages";

describe("publication configuration", () => {
  it("publishes exactly the approved route set", () => {
    expect(routeRegistry).toHaveLength(32);
    expect(publicRoutes).toHaveLength(26);
    expect(sitemapRoutes).toHaveLength(25);
    expect(publicRoutes.every((route) => !route.feature)).toBe(true);
    expect(sitemapRoutes.some((route) => route.path === "/thank-you")).toBe(false);
  });

  it("withholds every unresolved feature", () => {
    expect(featureKeys).toHaveLength(6);
    for (const key of featureKeys) expect(features[key].state).toBe("withheld");
  });

  it("keeps route paths and ids unique", () => {
    expect(new Set(routeRegistry.map((route) => route.path)).size).toBe(routeRegistry.length);
    expect(new Set(routeRegistry.map((route) => route.id)).size).toBe(routeRegistry.length);
  });

  it("uses one canonical business record", () => {
    expect(business.canonicalOrigin).toBe("https://rapidautoglass.com");
    expect(business.phone.href).toBe("tel:+16045404527");
    expect(business.physicalHours).toEqual([]);
    expect(business.sameAs).toEqual([]);
  });

  it("does not render internal verification markers or fabricated proof", () => {
    const renderedContent = JSON.stringify({ homeContent, pageContent });
    expect(renderedContent).not.toMatch(/OWNER VERIFICATION REQUIRED|lorem ipsum|five-star|5-star/i);
    expect(renderedContent).not.toMatch(/\bowner\b/i);
    expect(renderedContent).not.toMatch(/\b24\s*\/\s*7\b|same-day guarantee/i);
  });
});
