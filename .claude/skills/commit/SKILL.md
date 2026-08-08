---
name: commit
description: |
  Create one or more Conventional Commits for the current changes with the correct
  type and HumanOre module scope. Use when the user wants to commit work. Groups
  related changes into atomic commits and writes messages that pass the repo's
  commit-message hook.
disable-model-invocation: false
allowed-tools: "Bash(git status *), Bash(git diff *), Bash(git add *), Bash(git commit *), Bash(git log *), Read"
---

## Create a Conventional Commit

Goal: small, atomic, consistent commits. The repo's `check-commit-msg` hook already enforces the format — this skill produces the message correctly on the first try.

Rule reference: `docs/commit-convention.md`.

### Steps

1. **Review the state.** Run `git status` and `git diff` (staged + unstaged). Understand what changed.

2. **Group.** Split unrelated changes into separate commits (atomic commits). Each commit should be a single logical change. If needed, stage selectively with `git add <path>` — instead of a blind `git add -A`.

3. **Choose type + scope.**
   - **type**: `feat` (new behavior), `fix` (bug), `docs`, `style` (formatting, logic unchanged), `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
   - **scope** (module): `jobs, applications, candidates, candidate-portal, interviews, offers, references, contracts, dashboard, notifications, calendar, search, auth, rbac, users, departments, tenants, admin, settings, ui, i18n, white-label, config, deps, release`. If it cuts across multiple modules, pick the most dominant one or leave the scope empty.

4. **Write the message.**
   - Title: `<type>(<scope>): <summary>` — the summary starts lowercase, imperative mood, no period, ≤ ~72 characters.
   - Body (optional): explain _why_ it changed, not _how_. Reference the relevant wiki page or decision.
   - Breaking change: add `!` to the title (e.g. `feat(rbac)!: ...`) and a `BREAKING CHANGE:` note in the body.

5. **Commit.** `git commit -m "..."` (a second `-m` for the body if needed). The hook validates the message; if it rejects, fix and retry.

6. **Verify.** Show the result with `git log --oneline -n <count>`.

### Examples

```
feat(jobs): add time-remaining color coding to the job list
fix(applications): hide rejected applications from the default list
refactor(rbac): consolidate permission scope checks into a single helper
docs(wiki): clarify the 7.3 reference-check flow
chore(deps): update shadcn/ui components
```

### Things to avoid

- ❌ Empty messages like "wip", "fix", "update".
- ❌ Cramming dozens of unrelated changes into one commit.
- ❌ `git push` — don't push unless the user explicitly asks.
