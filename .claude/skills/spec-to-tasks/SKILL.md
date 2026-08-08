---
name: spec-to-tasks
description: |
  Turn a HumanOre wiki analysis page into a concrete, verifiable implementation
  task breakdown. Use when planning work for a module — reads the wiki spec
  (Genel Bakış / Sayfada Neler Var / Kullanıcı Hikayeleri / Kullanıcı Akışları /
  Notlar / Sorular) and produces ordered tasks with acceptance criteria, plus a
  list of open questions that must be resolved before build.
argument-hint: "[wiki-path-or-module]"
allowed-tools: "Read, Glob, Grep"
---

## Spec → Task Breakdown

Goal: turn a product analysis page under `wiki/` into small, buildable tasks. Source-true: decisions come from the wiki, no invention.

### Steps

1. **Find the source.** Locate the path/module given as an argument under `wiki/` (e.g. "başvurular" → `wiki/7-basvurular/README.md` and its subpages). Read the main page and all its subpages.

2. **Extract the structure.** Each page follows this template; parse the sections:
   - **Genel Bakış** (Overview) → the module's purpose, scope
   - **Sayfada Neler Var** (What's on the page) → UI components / fields → _component tasks_
   - **Kullanıcı Hikayeleri** (User stories) → the source of _acceptance criteria_
   - **Kullanıcı Akışları** (User flows) → _integration/e2e scenarios_
   - **Notlar** (Notes) → technical/operational constraints (RBAC, KVKK, performance, tenant isolation)
   - **Sorular / "Karar bekliyor"** (Questions / "Pending decision") → _open decisions_ (block the build)

3. **Produce the tasks.** Each task should be a thin vertical slice (one flow / one component), in this format:
   - Title (imperative): `feat(<scope>): ...`
   - Scope: which files/feature
   - Acceptance criteria: measurable items derived from the relevant user story
   - Dependencies: tasks that must come first
   - RBAC/KVKK note: is data access role-based, is there masking

4. **Dependency order.** Order the tasks as data model → query/action → list view → detail → mutation → notification/integration.

5. **Separate the open questions.** Collect the wiki's "Sorular" and "Karar bekliyor" / empty sections under a **Must Resolve Before Build** heading. The relevant task must not start until these are clarified.

6. **Output.** Give a summary with these sections: `Module`, `Tasks (ordered)`, `Open Questions`, `Out of Scope`. Keep it short and actionable; don't write code — this is a planning skill.

### Things to avoid

- ❌ Inventing requirements that aren't in the wiki.
- ❌ Large, monolithic tasks — split into thin vertical slices.
- ❌ Ignoring open questions and saying "we'll handle it later."
