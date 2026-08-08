#!/usr/bin/env node
/**
 * i18n-scan — deterministic (no-AI) health check for the message catalogs.
 *
 * Reports four kinds of drift between the canonical source locale (config's
 * `defaultLocale`, i.e. tr) and the others, plus code↔catalog consistency:
 *
 *   1. missingKeys       — key exists in source locale, absent in a target → needs translation
 *   2. orphanKeys        — key exists in a target locale but not in source → stale, cleanup candidate
 *   3. missingNamespaces — a namespace file exists in source but not in a target
 *   4. barrelDrift       — a namespace JSON on disk is not wired into the locale's index.ts barrel
 *   5. undefinedUsage     — a static t("ns.key") used in code but not defined in the source catalog
 *
 * This script NEVER writes. It only reports. Fixing is the job of i18n-merge +
 * the /i18n-sync skill, which preserve existing values (see docs/modules/LOCALIZATION.md).
 *
 * Modes:
 *   (default)  human-readable report
 *   --json     machine-readable report (consumed by /i18n-sync)
 *   --check    exit 1 if there is any actionable drift (for hooks / CI); prints a short summary
 *
 * Node-only, no dependencies (matches the repo's .githooks convention).
 */
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const MSG_DIR = "src/i18n/messages";
const SRC_DIRS = ["src"];
const args = new Set(process.argv.slice(2));
const asJson = args.has("--json");
const checkOnly = args.has("--check");

/* ------------------------------------------------------------------ helpers */

function flatten(obj, prefix = "") {
  return Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === "object" && !Array.isArray(v)
      ? flatten(v, `${prefix}${k}.`)
      : [[`${prefix}${k}`, v]],
  );
}

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

/** Canonical source locale — read from config so this never drifts from code. */
function readSourceLocale() {
  try {
    const cfg = readFileSync("src/i18n/config.ts", "utf8");
    const m = cfg.match(/defaultLocale[^=]*=\s*"([a-z-]+)"/);
    if (m) return m[1];
  } catch {}
  return "tr";
}

/** Locales = subdirectories of the messages dir (each holds one catalog). */
function readLocales() {
  return readdirSync(MSG_DIR).filter((d) =>
    statSync(join(MSG_DIR, d)).isDirectory(),
  );
}

/** namespace -> Map(flatKey -> value) for one locale. */
function loadCatalog(locale) {
  const dir = join(MSG_DIR, locale);
  const catalog = {};
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".json"))) {
    const ns = file.replace(/\.json$/, "");
    catalog[ns] = new Map(flatten(readJson(join(dir, file))));
  }
  return catalog;
}

/** Namespaces wired into a locale's index.ts barrel (via `import x from "./x.json"`). */
function barrelNamespaces(locale) {
  const barrel = join(MSG_DIR, locale, "index.ts");
  if (!existsSync(barrel)) return null;
  const text = readFileSync(barrel, "utf8");
  return new Set(
    [...text.matchAll(/from\s+"\.\/([\w-]+)\.json"/g)].map((m) => m[1]),
  );
}

/** Recursively collect .ts/.tsx files under the source dirs. */
function sourceFiles(dirs) {
  const out = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === "node_modules" || entry.name === ".next") continue;
        walk(p);
      } else if (/\.tsx?$/.test(entry.name) && !p.startsWith(MSG_DIR)) {
        out.push(p);
      }
    }
  };
  for (const d of dirs) if (existsSync(d)) walk(d);
  return out;
}

/**
 * Best-effort static scan of t("...") usage. Resolves the namespace from the
 * nearest useTranslations("ns") / getTranslations("ns") in the file. Only fully
 * static string-literal keys are resolved; template-literal keys (t(`ns.${x}`))
 * are reported as dynamic prefixes and skipped from the "undefined" check.
 */
function scanUsage(files) {
  const used = new Set(); // "ns.key"
  const dynamicPrefixes = new Set(); // "ns.prefix." — cannot verify exact key
  for (const file of files) {
    const text = readFileSync(file, "utf8");
    // Namespace bound in this file (last wins is fine for our single-namespace components).
    const nsMatch =
      text.match(/(?:use|get)Translations(?:\(\s*"([\w-]+)"\s*\))/) || [];
    const boundNs = nsMatch[1] || null;

    for (const m of text.matchAll(/\bt\(\s*"([\w.-]+)"/g)) {
      const key = m[1];
      // A dotted key with a known top-level namespace is treated as absolute.
      used.add(key.includes(".") ? key : boundNs ? `${boundNs}.${key}` : key);
    }
    for (const m of text.matchAll(/\bt\(\s*`([\w.-]*)\$\{/g)) {
      const prefix = m[1];
      dynamicPrefixes.add(
        prefix.includes(".") || !boundNs ? prefix : `${boundNs}.${prefix}`,
      );
    }
  }
  return { used, dynamicPrefixes };
}

/* -------------------------------------------------------------------- main */

const source = readSourceLocale();
const locales = readLocales();
if (!locales.includes(source)) {
  console.error(
    `i18n-scan: source locale "${source}" has no folder under ${MSG_DIR}`,
  );
  process.exit(2);
}

const catalogs = Object.fromEntries(locales.map((l) => [l, loadCatalog(l)]));
const srcCatalog = catalogs[source];
const srcNamespaces = Object.keys(srcCatalog);

const report = {
  source,
  locales,
  missingKeys: [], // { locale, ns, key, sourceValue }
  orphanKeys: [], // { locale, ns, key }
  missingNamespaces: [], // { locale, ns }
  barrelDrift: [], // { locale, ns, issue }
  undefinedUsage: [], // { key } used in code, not in source catalog
};

// 1-3: per target locale, compare against source.
for (const locale of locales) {
  if (locale === source) continue;
  const target = catalogs[locale];

  for (const ns of srcNamespaces) {
    if (!(ns in target)) {
      report.missingNamespaces.push({ locale, ns });
      for (const [key, sourceValue] of srcCatalog[ns]) {
        report.missingKeys.push({ locale, ns, key, sourceValue });
      }
      continue;
    }
    for (const [key, sourceValue] of srcCatalog[ns]) {
      if (!target[ns].has(key)) {
        report.missingKeys.push({ locale, ns, key, sourceValue });
      }
    }
    for (const key of target[ns].keys()) {
      if (!srcCatalog[ns].has(key)) {
        report.orphanKeys.push({ locale, ns, key });
      }
    }
  }
  // Namespaces present in target but not in source → also orphaned.
  for (const ns of Object.keys(target)) {
    if (!srcNamespaces.includes(ns)) {
      for (const key of target[ns].keys()) {
        report.orphanKeys.push({ locale, ns, key });
      }
    }
  }
}

// 4: barrel wiring per locale.
for (const locale of locales) {
  const wired = barrelNamespaces(locale);
  if (wired === null) {
    report.barrelDrift.push({
      locale,
      ns: "*",
      issue: "missing index.ts barrel",
    });
    continue;
  }
  const onDisk = Object.keys(catalogs[locale]);
  for (const ns of onDisk) {
    if (!wired.has(ns))
      report.barrelDrift.push({ locale, ns, issue: "not imported in barrel" });
  }
  for (const ns of wired) {
    if (!onDisk.includes(ns))
      report.barrelDrift.push({
        locale,
        ns,
        issue: "imported but file missing",
      });
  }
}

// 5: code usage vs source catalog (best-effort).
const { used, dynamicPrefixes } = scanUsage(sourceFiles(SRC_DIRS));
const srcAllKeys = new Set(
  srcNamespaces.flatMap((ns) =>
    [...srcCatalog[ns].keys()].map((k) => `${ns}.${k}`),
  ),
);
for (const key of used) {
  if (srcAllKeys.has(key)) continue;
  // Skip keys covered by a known dynamic prefix (e.g. jobs.status.${v}).
  if ([...dynamicPrefixes].some((p) => p && key.startsWith(p))) continue;
  // Only flag keys whose namespace we actually manage.
  const ns = key.split(".")[0];
  if (srcNamespaces.includes(ns)) report.undefinedUsage.push({ key });
}

/* ----------------------------------------------------------------- output */

const counts = {
  missingKeys: report.missingKeys.length,
  orphanKeys: report.orphanKeys.length,
  missingNamespaces: report.missingNamespaces.length,
  barrelDrift: report.barrelDrift.length,
  undefinedUsage: report.undefinedUsage.length,
};
// Actionable drift = anything /i18n-sync should fix. Orphans are advisory only.
const actionable =
  counts.missingKeys +
  counts.missingNamespaces +
  counts.barrelDrift +
  counts.undefinedUsage;

if (asJson) {
  console.log(JSON.stringify({ ...report, counts, actionable }, null, 2));
  process.exit(checkOnly && actionable ? 1 : 0);
}

if (checkOnly) {
  if (actionable === 0 && counts.orphanKeys === 0) {
    console.log("i18n ✓ catalogs in sync");
    process.exit(0);
  }
  const parts = [];
  if (counts.missingKeys)
    parts.push(`${counts.missingKeys} missing translation(s)`);
  if (counts.missingNamespaces)
    parts.push(`${counts.missingNamespaces} missing namespace(s)`);
  if (counts.barrelDrift) parts.push(`${counts.barrelDrift} barrel issue(s)`);
  if (counts.undefinedUsage)
    parts.push(`${counts.undefinedUsage} undefined key(s) used in code`);
  if (counts.orphanKeys) parts.push(`${counts.orphanKeys} orphan key(s)`);
  console.error(
    `i18n ⚠ ${parts.join(", ")} — run the \`/i18n-sync\` skill to fix`,
  );
  process.exit(actionable ? 1 : 0);
}

// Full human report.
const bySource = source.toUpperCase();
console.log(
  `i18n-scan — source: ${bySource}, locales: ${locales.join(", ")}\n`,
);
const section = (title, rows, fmt) => {
  console.log(`${title}: ${rows.length}`);
  for (const r of rows.slice(0, 50)) console.log(`  ${fmt(r)}`);
  if (rows.length > 50) console.log(`  … +${rows.length - 50} more`);
  console.log();
};
section(
  "Missing translations",
  report.missingKeys,
  (r) => `[${r.locale}] ${r.ns}.${r.key}  ←  "${r.sourceValue}"`,
);
section(
  "Missing namespaces",
  report.missingNamespaces,
  (r) => `[${r.locale}] ${r.ns}`,
);
section(
  "Barrel drift",
  report.barrelDrift,
  (r) => `[${r.locale}] ${r.ns} — ${r.issue}`,
);
section("Undefined keys used in code", report.undefinedUsage, (r) => r.key);
section(
  "Orphan keys (advisory)",
  report.orphanKeys,
  (r) => `[${r.locale}] ${r.ns}.${r.key}`,
);
console.log(
  actionable
    ? `→ ${actionable} actionable item(s). Run \`/i18n-sync\`.`
    : "✓ No actionable drift.",
);
