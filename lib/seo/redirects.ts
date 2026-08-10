import { featureKeys, type FeatureConfig, type FeatureKey } from "../../config/features";

export interface RedirectRow {
  old_url: string;
  new_url: string;
  status_code: "301" | "410";
  gate: FeatureKey | "";
  withheld_fallback_url: string;
  rationale: string;
}

export interface CompiledRedirects {
  redirects: Array<{ source: string; destination: string; statusCode: 301 }>;
  gone: string[];
}

function parseCsvRows(input: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;

  for (let i = 0; i < input.length; i += 1) {
    const char = input[i];
    const next = input[i + 1];

    if (char === '"') {
      if (quoted && next === '"') {
        field += '"';
        i += 1;
      } else {
        quoted = !quoted;
      }
    } else if (char === "," && !quoted) {
      row.push(field);
      field = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") i += 1;
      row.push(field);
      field = "";
      if (row.some(Boolean)) rows.push(row);
      row = [];
    } else {
      field += char;
    }
  }

  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }

  if (quoted) throw new Error("Redirect CSV contains an unterminated quoted field.");
  return rows;
}

export function parseRedirectCsv(input: string): RedirectRow[] {
  const [header, ...records] = parseCsvRows(input);
  const expected = [
    "old_url",
    "new_url",
    "status_code",
    "gate",
    "withheld_fallback_url",
    "rationale",
  ];

  if (!header || header.join("|") !== expected.join("|")) {
    throw new Error("Redirect CSV header does not match the six-column contract.");
  }

  return records.map((record, index) => {
    if (record.length !== expected.length) {
      throw new Error(`Redirect CSV row ${index + 2} has ${record.length} columns.`);
    }
    const row = Object.fromEntries(expected.map((key, column) => [key, record[column]])) as unknown as RedirectRow;
    if (!row.old_url.startsWith("/")) throw new Error(`Invalid old_url at row ${index + 2}.`);
    if (row.status_code !== "301" && row.status_code !== "410") {
      throw new Error(`Invalid status code at row ${index + 2}.`);
    }
    if (row.gate && !featureKeys.includes(row.gate as FeatureKey)) {
      throw new Error(`Invalid feature gate at row ${index + 2}.`);
    }
    if (row.status_code === "301" && !row.new_url.startsWith("/")) {
      throw new Error(`Invalid new_url at row ${index + 2}.`);
    }
    if (row.status_code === "410" && (row.new_url || row.gate || row.withheld_fallback_url)) {
      throw new Error(`A 410 row cannot contain a destination or feature gate at row ${index + 2}.`);
    }
    if (row.gate && !row.withheld_fallback_url.startsWith("/")) {
      throw new Error(`Gated redirect has no valid fallback at row ${index + 2}.`);
    }
    return row;
  });
}

export function compileRedirects(
  input: string,
  features: FeatureConfig,
  knownPublicPaths: readonly string[],
): CompiledRedirects {
  const rows = parseRedirectCsv(input);
  const oldPaths = new Set(rows.map((row) => row.old_url));
  const knownPaths = new Set(knownPublicPaths);
  const seen = new Set<string>();
  const result: CompiledRedirects = { redirects: [], gone: [] };

  for (const row of rows) {
    if (seen.has(row.old_url)) throw new Error(`Duplicate redirect source: ${row.old_url}`);
    seen.add(row.old_url);

    if (row.status_code === "410") {
      result.gone.push(row.old_url);
      continue;
    }

    const gateApproved = row.gate ? features[row.gate]?.state === "approved" : true;
    const destination = gateApproved ? row.new_url : row.withheld_fallback_url;

    if (gateApproved && row.old_url === row.new_url) continue;
    if (!destination) throw new Error(`Redirect ${row.old_url} has no resolved destination.`);
    if (!knownPaths.has(destination)) {
      throw new Error(`Redirect ${row.old_url} targets unknown or withheld route ${destination}.`);
    }
    if (oldPaths.has(destination)) {
      const samePathWithheldFallback = row.old_url === row.new_url && destination !== row.old_url;
      if (!samePathWithheldFallback) {
        throw new Error(`Redirect ${row.old_url} would create a chain through ${destination}.`);
      }
    }

    result.redirects.push({ source: row.old_url, destination, statusCode: 301 });
  }

  return result;
}
