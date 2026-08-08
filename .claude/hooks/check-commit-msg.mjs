#!/usr/bin/env node
/**
 * PreToolUse hook — inspects Bash `git commit` calls.
 * BLOCKS the commit (exit 2) if the message does not follow Conventional Commits.
 * Allows commits where the message cannot be extracted (editor commit, --amend, etc.).
 * No dependencies — Node only.
 */
import { readFileSync } from "node:fs";

const TYPES = [
  "feat",
  "fix",
  "docs",
  "style",
  "refactor",
  "perf",
  "test",
  "build",
  "ci",
  "chore",
  "revert",
];

// Known scopes (feature modules + cross-cutting layers). Not required, but recommended for consistency.
const SCOPES = [
  "jobs",
  "applications",
  "candidates",
  "candidate-portal",
  "interviews",
  "offers",
  "references",
  "contracts",
  "dashboard",
  "notifications",
  "calendar",
  "search",
  "auth",
  "rbac",
  "users",
  "departments",
  "tenants",
  "admin",
  "settings",
  "ui",
  "i18n",
  "white-label",
  "config",
  "deps",
  "release",
];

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

if (data.tool_name !== "Bash") process.exit(0);
const command = (data.tool_input && data.tool_input.command) || "";

// Not a git commit — leave it alone.
if (!/\bgit\b[\s\S]*\bcommit\b/.test(command)) process.exit(0);
// Allow editor-based / message-less commits.
if (/--amend|--no-edit|--fixup|--squash/.test(command)) process.exit(0);

function extractMessage(cmd) {
  // First, heredoc: the `git commit -m "$(cat <<'EOF' ... EOF)"` pattern.
  const heredoc = cmd.match(/<<-?\s*['"]?(\w+)['"]?\s*\n([\s\S]*?)\n\s*\1/);
  if (heredoc) return heredoc[2];
  // Plain -m "..." / -m '...'. Treat as unparseable if it contains command substitution/heredoc.
  const dq = cmd.match(/-m\s+"([^"]*)"/);
  if (dq && !/\$\(|<</.test(dq[1])) return dq[1];
  const sq = cmd.match(/-m\s+'([^']*)'/);
  if (sq && !/\$\(|<</.test(sq[1])) return sq[1];
  return null;
}

const message = extractMessage(command);
if (message == null) process.exit(0); // could not parse → do not block

const firstLine = message.split("\n")[0].trim();
const pattern =
  /^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\([a-z0-9\-]+\))?(!)?: .+/;

if (pattern.test(firstLine)) process.exit(0);

process.stderr.write(
  `❌ Commit rejected — the message does not follow Conventional Commits.\n\n` +
    `Expected format:  <type>(<scope>): <summary>\n` +
    `  type    : ${TYPES.join(" | ")}\n` +
    `  scope   : (optional) e.g. ${SCOPES.slice(0, 8).join(", ")}, ...\n` +
    `  summary : starts lowercase, no trailing period, imperative mood\n\n` +
    `Examples:\n` +
    `  feat(jobs): add remaining-time coloring to the job post list\n` +
    `  fix(applications): hide rejected applications from the default list\n` +
    `  refactor(rbac): consolidate permission checks into one helper\n\n` +
    `Received: "${firstLine}"\n` +
    `Detail: docs/commit-convention.md\n`,
);
process.exit(2);
