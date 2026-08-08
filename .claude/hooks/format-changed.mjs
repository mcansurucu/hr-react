#!/usr/bin/env node
/**
 * PostToolUse hook — runs after Edit / Write / MultiEdit.
 * Auto-formats the changed files with Prettier + ESLint.
 * NON-BLOCKING: exits silently if the tools (node_modules) are absent or an error occurs.
 * No dependencies — Node only.
 */
import { readFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";

function readStdin() {
  try {
    return readFileSync(0, "utf8");
  } catch {
    return "";
  }
}

let data;
try {
  data = JSON.parse(readStdin() || "{}");
} catch {
  process.exit(0);
}

const input = data.tool_input || {};
const files = new Set();
if (typeof input.file_path === "string") files.add(input.file_path);
// MultiEdit / other variants also carry file_path; paths may also live inside edits[].
if (Array.isArray(input.edits)) {
  for (const e of input.edits)
    if (e && typeof e.file_path === "string") files.add(e.file_path);
}

const FORMAT_EXT = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".json",
  ".jsonc",
  ".css",
  ".scss",
  ".md",
  ".mdx",
  ".yaml",
  ".yml",
  ".html",
]);
const LINT_EXT = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"]);

const targets = [...files].filter(
  (f) => f && existsSync(f) && FORMAT_EXT.has(path.extname(f)),
);
if (targets.length === 0) process.exit(0);

const projectDir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const bin = (name) => path.join(projectDir, "node_modules", ".bin", name);

const run = (cmd, args) => {
  try {
    spawnSync(cmd, args, { cwd: projectDir, stdio: "ignore", timeout: 45_000 });
  } catch {
    /* swallow — the hook must never block */
  }
};

if (existsSync(bin("prettier"))) {
  run(bin("prettier"), [
    "--write",
    "--ignore-unknown",
    "--log-level",
    "silent",
    ...targets,
  ]);
}

if (existsSync(bin("eslint"))) {
  const lintable = targets.filter((f) => LINT_EXT.has(path.extname(f)));
  if (lintable.length) {
    run(bin("eslint"), [
      "--fix",
      "--no-error-on-unmatched-pattern",
      ...lintable,
    ]);
  }
}

process.exit(0);
