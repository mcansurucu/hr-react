#!/usr/bin/env node
/**
 * i18n-merge — writes translations into the catalogs with a hard "never
 * overwrite" guarantee. This is the ONLY component allowed to write message
 * JSON, and it is deterministic: the AI (/i18n-sync skill) produces values and
 * hands them here, but the overwrite-protection lives in code, not in the AI's
 * good intentions.
 *
 * Rule: a key that already exists is preserved, whatever its value and however
 * it got there (hand-edited or previously generated). Only genuinely absent
 * keys are added. This is what makes hand-tuned translations safe.
 *
 * Input: a JSON payload on stdin, shaped like the catalog itself —
 *   {
 *     "tr": { "<namespace>": { ...nested keys... } },
 *     "en": { "<namespace>": { ...nested keys... } }
 *   }
 * Unknown locales (no folder under messages/) are rejected. Namespaces that
 * don't exist yet are created (empty JSON + barrel wiring). Namespace names
 * must be valid JS identifiers (camelCase), e.g. `jobPosts`, not `job-posts`.
 *
 * Flags:
 *   --dry-run   report what would change without writing
 *
 * Node-only, no dependencies.
 */
import {
  readFileSync,
  writeFileSync,
  readdirSync,
  existsSync,
  mkdirSync,
} from "node:fs";
import { join } from "node:path";

const MSG_DIR = "src/i18n/messages";
const dryRun = process.argv.includes("--dry-run");

function readSourceLocale() {
  try {
    const m = readFileSync("src/i18n/config.ts", "utf8").match(
      /defaultLocale[^=]*=\s*"([a-z-]+)"/,
    );
    if (m) return m[1];
  } catch {}
  return "tr";
}

const IDENT = /^[A-Za-z_$][A-Za-z0-9_$]*$/;

/** Deep-merge `incoming` into `target`, preserving every existing leaf. */
function mergePreserve(target, incoming, prefix, added, skipped) {
  for (const [k, v] of Object.entries(incoming)) {
    const fk = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) {
      if (target[k] != null && typeof target[k] !== "object") {
        // Existing scalar vs incoming object → preserve the scalar, skip branch.
        skipped.push(fk);
        continue;
      }
      if (target[k] == null) target[k] = {};
      mergePreserve(target[k], v, fk, added, skipped);
    } else if (k in target) {
      skipped.push(fk); // NEVER overwrite an existing value
    } else {
      target[k] = v;
      added.push(fk);
    }
  }
}

/** Rebuild a locale's index.ts barrel from the namespace files on disk. */
function regenBarrel(locale) {
  const dir = join(MSG_DIR, locale);
  const namespaces = readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""))
    .sort();

  const barrelPath = join(dir, "index.ts");
  // Preserve the existing doc comment (tr and en have different wording).
  let doc = "";
  if (existsSync(barrelPath)) {
    const m = readFileSync(barrelPath, "utf8").match(/\/\*\*[\s\S]*?\*\//);
    if (m) doc = `${m[0]}\n`;
  }
  const imports = namespaces
    .map((ns) => `import ${ns} from "./${ns}.json";`)
    .join("\n");
  const list = namespaces.join(", ");
  const body = `${imports}\n\n${doc}const messages = { ${list} };\n\nexport default messages;\n`;

  if (!dryRun) writeFileSync(barrelPath, body);
  return namespaces;
}

/* -------------------------------------------------------------------- main */

let raw = "";
process.stdin.setEncoding("utf8");
for await (const chunk of process.stdin) raw += chunk;

let payload;
try {
  payload = JSON.parse(raw || "{}");
} catch (e) {
  console.error(`i18n-merge: invalid JSON on stdin — ${e.message}`);
  process.exit(2);
}

const source = readSourceLocale();
const validLocales = new Set(
  readdirSync(MSG_DIR).filter(
    (d) =>
      existsSync(join(MSG_DIR, d, "index.ts")) || existsSync(join(MSG_DIR, d)),
  ),
);

const summary = {
  added: {},
  skipped: {},
  createdNamespaces: [],
  barrelsUpdated: [],
};
let touchedBarrelLocales = new Set();

for (const [locale, namespaces] of Object.entries(payload)) {
  if (!validLocales.has(locale)) {
    console.error(
      `i18n-merge: unknown locale "${locale}" (no folder under ${MSG_DIR}) — skipped`,
    );
    continue;
  }
  const dir = join(MSG_DIR, locale);
  if (!existsSync(dir) && !dryRun) mkdirSync(dir, { recursive: true });

  for (const [ns, incoming] of Object.entries(namespaces)) {
    if (!IDENT.test(ns)) {
      console.error(
        `i18n-merge: namespace "${ns}" is not a valid identifier (use camelCase) — skipped`,
      );
      continue;
    }
    const file = join(dir, `${ns}.json`);
    const existed = existsSync(file);
    if (!existed) {
      summary.createdNamespaces.push(`${locale}/${ns}`);
      touchedBarrelLocales.add(locale);
    }
    const current = existed ? JSON.parse(readFileSync(file, "utf8")) : {};

    const added = [];
    const skipped = [];
    mergePreserve(current, incoming, "", added, skipped);

    if (added.length && !dryRun) {
      writeFileSync(file, JSON.stringify(current, null, 2) + "\n");
    }
    if (added.length) summary.added[`${locale}/${ns}`] = added;
    if (skipped.length) summary.skipped[`${locale}/${ns}`] = skipped;
  }
}

// Regenerate barrels for any locale that gained a namespace file.
for (const locale of touchedBarrelLocales) {
  regenBarrel(locale);
  summary.barrelsUpdated.push(locale);
}

/* ----------------------------------------------------------------- report */

const totalAdded = Object.values(summary.added).reduce(
  (n, a) => n + a.length,
  0,
);
const totalSkipped = Object.values(summary.skipped).reduce(
  (n, a) => n + a.length,
  0,
);

console.log(`i18n-merge${dryRun ? " (dry-run)" : ""}:`);
console.log(`  added:   ${totalAdded} key(s)`);
console.log(
  `  skipped: ${totalSkipped} existing key(s) preserved (never overwritten)`,
);
if (summary.createdNamespaces.length)
  console.log(`  created: ${summary.createdNamespaces.join(", ")}`);
if (summary.barrelsUpdated.length)
  console.log(
    `  barrels: regenerated for ${summary.barrelsUpdated.join(", ")}`,
  );
for (const [where, keys] of Object.entries(summary.added)) {
  console.log(`  + ${where}: ${keys.join(", ")}`);
}
