# Commit Convention — HumanOre

This repo uses **[Conventional Commits](https://www.conventionalcommits.org/)**. The format is enforced by a Claude Code hook (`.claude/hooks/check-commit-msg.mjs`); a non-compliant `git commit -m` is **rejected**.

## Format

```
<type>(<scope>): <summary>

[optional body: WHY it changed, not how]

[optional footer: BREAKING CHANGE, issue reference]
```

- **summary**: starts lowercase, imperative mood ("add", "fix"), no trailing period, ≤ ~72 characters.
- **body**: the rationale for the change; reference the relevant wiki page/decision.
- **breaking change**: `!` in the header (e.g. `feat(rbac)!: ...`) and `BREAKING CHANGE: ...` in the footer.

## Types

| type       | when                                        |
| ---------- | ------------------------------------------- |
| `feat`     | new user-visible behavior                   |
| `fix`      | bug fix                                     |
| `docs`     | documentation only (wiki, README, comments) |
| `style`    | formatting; no logic change                 |
| `refactor` | restructuring that does not change behavior |
| `perf`     | performance improvement                     |
| `test`     | adding/fixing tests                         |
| `build`    | build system, dependencies                  |
| `ci`       | CI/CD configuration                         |
| `chore`    | other maintenance work                      |
| `revert`   | reverting a previous commit                 |

## Scopes (module)

Feature modules and cross-cutting layers:

`jobs`, `applications`, `candidates`, `candidate-portal`, `interviews`, `offers`, `references`, `contracts`, `dashboard`, `notifications`, `calendar`, `search`, `auth`, `rbac`, `users`, `departments`, `tenants`, `admin`, `settings`, `ui`, `i18n`, `white-label`, `config`, `deps`, `release`

Scope is optional but recommended. For changes that cut across multiple modules, pick the most dominant scope or leave it out.

## Examples

```
feat(jobs): add remaining-time coloring to the job post list
fix(applications): hide rejected applications from the default list
refactor(rbac): consolidate permission-scope checks into one helper
perf(applications): move the applications table to server-side pagination
docs(wiki): clarify the 7.3 reference research flow
test(rbac): add department-scope permission scenarios
chore(deps): update shadcn/ui components
feat(rbac)!: move role assignment to multi-role

BREAKING CHANGE: User.role_ids[] is used instead of User.role_id.
```

## Principles

- **Atomic commits**: one commit = one logical change. Separate unrelated changes (selective staging with `git add <path>`).
- **Frequent, small commits**: a commit is a "savepoint".
- The `/commit` skill reviews the staged changes and produces a correct message.
