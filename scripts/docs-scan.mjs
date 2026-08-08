#!/usr/bin/env node
/**
 * docs-scan — deterministic (no-AI) check that every feature module is
 * documented. Mirrors scripts/i18n-scan.mjs in spirit.
 *
 * Source of truth: docs/modules/README.md holds the module index table. Each
 * row maps a feature folder → its how-it-works doc. This script compares that
 * index against src/features/* and the doc files on disk, reporting:
 *
 *   1. missingFromIndex — a src/features/<x> folder with no index row
 *   2. missingDocFile   — an index row whose <DOC>.md doesn't exist
 *   3. orphanIndex      — an index row whose feature folder no longer exists (advisory)
 *
 * Never writes. Fixing is the job of /new-module (scaffolds) + /document-module
 * (AI writes the doc). See docs/modules/README.md.
 *
 * Modes: (default) human report · --json (for the skill) · --check (exit 1 on drift, for hooks).
 * Node-only, no dependencies.
 */
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const FEATURES_DIR = "src/features";
const DOCS_DIR = "docs/modules";
const INDEX_FILE = join(DOCS_DIR, "README.md");

const args = new Set(process.argv.slice(2));
const asJson = args.has("--json");
const checkOnly = args.has("--check");

/**
 * Parse the index table in docs/modules/README.md. Expected columns:
 *   | Module | Feature | Doc | Route | Status |
 * `Feature` is the src/features/<name> folder (or "—" for cross-cutting docs
 * like localization that have no single feature folder). `Doc` is a link or
 * bare filename ending in .md.
 */
function parseIndex() {
  if (!existsSync(INDEX_FILE)) return [];
  const rows = [];
  for (const line of readFileSync(INDEX_FILE, "utf8").split("\n")) {
    const m = line.match(/^\s*\|(.+)\|\s*$/);
    if (!m) continue;
    const cells = m[1].split("|").map((c) => c.trim());
    if (cells.length < 3) continue;
    const [module, featureRaw, docCell] = cells;
    // Skip header / separator rows.
    if (module.toLowerCase() === "module") continue;
    if (cells.every((c) => c === "" || /^:?-+:?$/.test(c))) continue;
    // Feature cell may be wrapped in backticks (`jobs`) or be "—" for cross-cutting.
    const feature = featureRaw.replace(/[`]/g, "").trim();
    const docMatch = docCell.match(/([A-Za-z0-9_]+\.md)/);
    rows.push({ module, feature, doc: docMatch ? docMatch[1] : null });
  }
  return rows;
}

const featureDirs = existsSync(FEATURES_DIR)
  ? readdirSync(FEATURES_DIR).filter((d) =>
      statSync(join(FEATURES_DIR, d)).isDirectory(),
    )
  : [];

const index = parseIndex();
const indexedFeatures = new Set(
  index.map((r) => r.feature).filter((f) => f && f !== "—"),
);

const report = {
  missingFromIndex: [], // feature folders with no index row
  missingDocFile: [], // index rows whose doc file is absent
  orphanIndex: [], // index rows pointing at a gone feature
};

for (const feature of featureDirs) {
  if (!indexedFeatures.has(feature)) report.missingFromIndex.push(feature);
}
for (const row of index) {
  if (row.doc && !existsSync(join(DOCS_DIR, row.doc))) {
    report.missingDocFile.push({ module: row.module, doc: row.doc });
  }
  if (
    row.feature &&
    row.feature !== "—" &&
    !featureDirs.includes(row.feature)
  ) {
    report.orphanIndex.push({ module: row.module, feature: row.feature });
  }
}

const counts = {
  missingFromIndex: report.missingFromIndex.length,
  missingDocFile: report.missingDocFile.length,
  orphanIndex: report.orphanIndex.length,
};
const actionable = counts.missingFromIndex + counts.missingDocFile;

if (asJson) {
  console.log(JSON.stringify({ ...report, counts, actionable }, null, 2));
  process.exit(checkOnly && actionable ? 1 : 0);
}

if (checkOnly) {
  if (actionable === 0 && counts.orphanIndex === 0) {
    console.log("docs ✓ every module documented");
    process.exit(0);
  }
  const parts = [];
  if (counts.missingFromIndex)
    parts.push(`${counts.missingFromIndex} undocumented module(s)`);
  if (counts.missingDocFile)
    parts.push(`${counts.missingDocFile} missing doc file(s)`);
  if (counts.orphanIndex)
    parts.push(`${counts.orphanIndex} orphan index row(s)`);
  console.error(
    `docs ⚠ ${parts.join(", ")} — run the \`/document-module\` skill to fix`,
  );
  process.exit(actionable ? 1 : 0);
}

// Human report.
console.log(`docs-scan — features: ${featureDirs.join(", ") || "(none)"}\n`);
const section = (title, rows, fmt) => {
  console.log(`${title}: ${rows.length}`);
  for (const r of rows) console.log(`  ${fmt(r)}`);
  console.log();
};
section(
  "Undocumented modules (no index row)",
  report.missingFromIndex,
  (f) => `src/features/${f}`,
);
section(
  "Missing doc files (indexed, absent)",
  report.missingDocFile,
  (r) => `${r.doc} (${r.module})`,
);
section(
  "Orphan index rows (advisory)",
  report.orphanIndex,
  (r) => `${r.module} → src/features/${r.feature}`,
);
console.log(
  actionable
    ? `→ ${actionable} actionable item(s). Run \`/document-module\`.`
    : "✓ Every feature module is documented.",
);
