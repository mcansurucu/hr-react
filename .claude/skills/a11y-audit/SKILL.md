---
name: a11y-audit
description: |
  Accessibility audit of a component or page against WCAG 2.1 AA. Use when you want
  to verify keyboard access, screen-reader semantics, focus management, forms, and
  color contrast for HumanOre UI. Produces a checklist result with concrete fixes.
argument-hint: "[file-or-route]"
allowed-tools: "Read, Glob, Grep, Bash(pnpm *)"
---

## Accessibility Audit (WCAG 2.1 AA)

Goal: make both HumanOre's internal-user and candidate interfaces accessible. Read the given component/page and audit it against the list below.

### Checklist

**Semantics & Structure**

- [ ] Correct HTML element (`<button>`, `<a>`, `<nav>`, `<main>`, `<table>` ...) — no `div` impersonating a button.
- [ ] Sensible heading hierarchy (`h1`→`h2`→...), no skips.
- [ ] Landmarks present (header/nav/main/footer).

**Keyboard**

- [ ] All interactive elements reachable with Tab, in a sensible order.
- [ ] Visible focus ring present (via Tailwind `focus-visible:`).
- [ ] Focus trap and `Esc`-to-close correct in dialog/dropdown/menu.
- [ ] No keyboard trap.

**Screen Reader**

- [ ] Interactive elements have accessible names; `aria-label` on icon-only buttons.
- [ ] Images carry `alt` (decorative → `alt=""`).
- [ ] Dynamic changes (toast, form error, live counter) are announced with `aria-live`.
- [ ] `aria-*` used only when needed and correctly (wrong ARIA is worse than no ARIA).

**Forms**

- [ ] Every field bound with `<label htmlFor>` (a placeholder is not a label).
- [ ] Error message associated with the field via `aria-describedby`, `aria-invalid` set.
- [ ] Required fields marked programmatically.

**Color & Contrast**

- [ ] Text contrast ≥ 4.5:1 (large text ≥ 3:1).
- [ ] Meaning does not rely on color alone (e.g. a job's "time remaining" / status: color + text/icon together).
- [ ] Focus/hover states don't differ by color alone.

**Motion & Time**

- [ ] `prefers-reduced-motion` is respected.
- [ ] If there's an automatic timeout, there's a warning/extension option.

### Output

For each failing item: `file:line — issue — concrete fix`. List by severity. Where possible, point to the a11y behavior the relevant shadcn primitive already provides (avoid reinventing it). Don't modify code; give findings and fixes.
