# Git hooks

Version-controlled git hooks for this repo. Wired up via `core.hooksPath`, which is
set automatically by the `prepare` npm script on `pnpm install`:

```json
"prepare": "git config core.hooksPath .githooks || true"
```

If hooks don't fire, run it once manually:

```bash
git config core.hooksPath .githooks
```

## Hooks

- **`pre-commit`** — bumps the **patch** version in `package.json` on every commit and
  re-stages `package.json`, so each commit carries a version bump. Skips merge/rebase
  commits and never blocks a commit (exits 0 even on error). Node-only, no dependencies.

> Note: this is separate from the Claude Code hooks in `.claude/hooks/` (which run inside
> Claude Code, not git). See [`docs/commit-convention.md`](../docs/commit-convention.md).
