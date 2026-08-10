import { describe, expect, it } from "vitest";
import { getRoute } from "@/config/routes";
import { pageContent } from "@/content/pages";
import { globalGraph, pageGraph } from "@/lib/seo/schema";

describe("structured data", () => {
  it("serializes the global graph without an invented rating or hours", () => {
    const json = JSON.stringify(globalGraph());
    expect(() => JSON.parse(json)).not.toThrow();
    expect(json).not.toMatch(/aggregateRating|openingHours|priceRange/);
  });

  it("builds visible FAQ content into FAQPage schema", () => {
    const route = getRoute("/faq")!;
    const graph = pageGraph(route, [{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }], pageContent.faq.faq);
    const page = graph["@graph"][0] as Record<string, unknown>;
    expect(page["@type"]).toBe("FAQPage");
    expect((page.mainEntity as unknown[]).length).toBe(pageContent.faq.faq?.length);
  });

  it("uses Article only for a visible guide", () => {
    const route = getRoute("/resources/repair-or-replace-windshield")!;
    const graph = pageGraph(route, [{ name: "Home", path: "/" }]);
    expect(graph["@graph"][0]).toMatchObject({ "@type": "Article", author: { "@id": "https://rapidautoglass.com/#organization" } });
  });
});
