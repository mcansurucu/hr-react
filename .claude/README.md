# `.claude/` — Claude Code Tooling Guide

This folder contains ready-made Claude Code tools that keep HumanOre **modular, consistent, and scalable**: Skills, Agents, and Hooks. The goal is for everyone working on the project (human + AI) to follow the same rules. For the core conventions, see [`CLAUDE.md`](../CLAUDE.md) in the root directory.

## Contents

```
.claude/
  settings.json          # permissions (allow/deny) + hook registrations  [committed]
  settings.local.json    # personal/machine settings                      [git-ignored]
  hooks/
    format-changed.mjs   # PostToolUse: formats changed files with Prettier+ESLint
    check-commit-msg.mjs # PreToolUse: blocks commits that aren't conventional-commit
  skills/                # workflows invoked with /<name>
    new-module/  new-component/  spec-to-tasks/  commit/  review-frontend/  a11y-audit/
  agents/                # specialist sub-agents you can delegate to
    frontend-engineer.md  code-reviewer.md  design-reviewer.md  spec-analyst.md
```

## Skills — when to use them

| Skill              | Purpose                                                                                                     |
| ------------------ | ----------------------------------------------------------------------------------------------------------- |
| `/new-module`      | Scaffolds a standard module skeleton under `src/features/<x>` (barrel, types, zod, RBAC-aware actions).     |
| `/new-component`   | Creates a React component that follows the shadcn/Tailwind/a11y rules.                                      |
| `/spec-to-tasks`   | Turns a `wiki/` module page into an ordered task breakdown with acceptance criteria + lists open questions. |
| `/commit`          | Produces conventional commit(s) with the correct type/scope for the current changes.                        |
| `/review-frontend` | Pre-merge five-axis review (types, boundaries, a11y, design system, performance).                           |
| `/a11y-audit`      | WCAG 2.1 AA audit for a component/page.                                                                     |

Skills trigger both manually via `/name` and automatically when the context matches their description.

## Agents — when to use them

| Agent               | Role                                                               | Write access   |
| ------------------- | ------------------------------------------------------------------ | -------------- |
| `frontend-engineer` | Builds components/modules, wires actions.                          | Yes            |
| `code-reviewer`     | Reviews the diff across 5 axes + security/privacy.                 | No (read-only) |
| `design-reviewer`   | Design-system + a11y consistency; design comparison via Figma MCP. | No (read-only) |
| `spec-analyst`      | Extracts structured requirements from `wiki/`.                     | No (read-only) |

## Hooks — automatic behaviors

- **Formatting (non-blocking):** After every Edit/Write, changed `.ts/.tsx/.css/.md/...` files are fixed with Prettier + ESLint `--fix`. If the tools (`node_modules`) aren't installed yet, this is **silently skipped**.
- **Commit check (blocking):** A `git commit` message that doesn't follow the Conventional Commits format is rejected. See [`docs/commit-convention.md`](../docs/commit-convention.md).
- **Secret protection (denies):** Reading `.env*`, `secrets/**`, `*.pem`, `*.key` is blocked (`settings.json` deny list).

The hooks are dependency-free — they use only **Node** (guaranteed in a JS project); no `jq`/`python` required.

## Permissions

The `permissions.allow` block in `settings.json` reduces unnecessary permission prompts by pre-approving common, safe `pnpm`/`git` commands. `permissions.deny` protects secret files. Outward-facing operations like push are intentionally **not** on the allow list — they ask for approval.

`.claude/settings.local.json` is personal and in `.gitignore`; you can put your own temporary permissions/settings here, and they won't go to the repo.

## Next step (once the app is initialized)

When the project is set up with `create-next-app`, the following scripts should be added to `package.json` (the hooks and skills depend on them):

```jsonc
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "format": "prettier --write .",
    "typecheck": "tsc --noEmit",
    "test": "vitest",
  },
}
```

In addition, `prettier` and `eslint` (and the chosen test tool) should be installed as devDependencies so the formatting hook becomes active.

## Optional: Addy Osmani Agent Skills

The skills/agents in this repo were written **specifically** for HumanOre. If you want a broader, general-purpose engineering skill library, you can reference [Addy Osmani's `agent-skills`](https://github.com/addyosmani/agent-skills) (spec→plan→build→verify→review→ship lifecycle, 24 skills) and [`web-quality-skills`](https://github.com/addyosmani/web-quality-skills) (Core Web Vitals, a11y, SEO):

```bash
npx skills add addyosmani/agent-skills
npx skills add addyosmani/web-quality-skills
```

These are not required; the project-specific set here already covers the core workflow. If you add them, mind the naming so it doesn't clash with the tables in this README.
