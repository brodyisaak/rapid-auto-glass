import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { features } from "@/config/features";
import { publicRoutes } from "@/config/routes";
import { compileRedirects, parseRedirectCsv } from "@/lib/seo/redirects";

const redirectCsv = readFileSync(join(process.cwd(), "seo/redirect-map.csv"), "utf8");
const publicPaths = publicRoutes.map((route) => route.path);

describe("legacy redirect compiler", () => {
  it("compiles every row to a literal 301 or reviewed 410", () => {
    const rows = parseRedirectCsv(redirectCsv);
    const compiled = compileRedirects(redirectCsv, features, publicPaths);

    expect(rows).toHaveLength(130);
    expect(compiled.redirects).toHaveLength(127);
    expect(compiled.gone).toHaveLength(3);
    expect(compiled.redirects.every((redirect) => redirect.statusCode === 301)).toBe(true);
  });

  it("resolves every withheld gated row to its approved public fallback", () => {
    const rows = parseRedirectCsv(redirectCsv);
    const compiled = compileRedirects(redirectCsv, features, publicPaths);
    const bySource = new Map(compiled.redirects.map((redirect) => [redirect.source, redirect.destination]));

    for (const row of rows.filter((item) => item.gate)) {
      expect(bySource.get(row.old_url)).toBe(row.withheld_fallback_url);
      expect(publicPaths).toContain(row.withheld_fallback_url);
      expect(publicPaths).not.toContain(row.new_url);
    }
  });

  it("rejects unknown gates", () => {
    const csv = [
      "old_url,new_url,status_code,gate,withheld_fallback_url,rationale",
      "/old,/services,301,notAFeature,/services,invalid gate",
    ].join("\n");
    expect(() => parseRedirectCsv(csv)).toThrow(/Invalid feature gate/);
  });

  it("rejects duplicate sources and redirect chains", () => {
    const duplicate = [
      "old_url,new_url,status_code,gate,withheld_fallback_url,rationale",
      "/old,/services,301,,,one",
      "/old,/contact,301,,,two",
    ].join("\n");
    expect(() => compileRedirects(duplicate, features, publicPaths)).toThrow(/Duplicate/);

    const chain = [
      "old_url,new_url,status_code,gate,withheld_fallback_url,rationale",
      "/old,/middle,301,,,one",
      "/middle,/services,301,,,two",
    ].join("\n");
    expect(() => compileRedirects(chain, features, [...publicPaths, "/middle"])).toThrow(/chain/);
  });
});
