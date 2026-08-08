---
name: new-component
description: |
  Create a new React component the HumanOre way — Server Component by default,
  shadcn/ui primitives for UI, typed props, Tailwind-only styling, and WCAG 2.1 AA
  accessibility. Use when building or refactoring any UI component so it matches the
  project's design-system and modularity conventions.
argument-hint: "[ComponentName] [feature|shared]"
allowed-tools: "Read, Glob, Grep, Write, Edit, Bash(pnpm dlx shadcn *), Bash(pnpm *)"
---

## Create a New Component

Goal: every component is produced in the same pattern, accessible, and faithful to the design system.

Architecture: `docs/frontend-architecture.md`. UI primitives are always in `src/components/ui` (shadcn) — these are not edited arbitrarily by hand; they are added with `pnpm dlx shadcn@latest add <primitive>`.

### Decide: where?

- **Feature-specific** → `src/features/<module>/components/<Component>.tsx`
- **Shared composite component across modules** → `src/components/common/<Component>.tsx`
- **Design-system primitive (button, dialog, table...)** → add it under `src/components/ui` with `pnpm dlx shadcn@latest add <name>`, don't hand-write it.

### Rules

1. **Server Component by default.** Add `"use client"` at the top of the file only if interaction (state, effect, event handler, browser API) is required. Keep client components at the leaf level; do data fetching in a Server Component.

2. **Typed props.** Define and export `interface <Component>Props`. Use `React.ReactNode` for `children`. `any` is forbidden. Model variants with discriminated unions.

3. **Tailwind only.** No inline style / separate CSS file. Use `cn()` (`@/lib/utils`) for conditional classes. If there are many variants, use `cva` (class-variance-authority).

4. **Use shadcn/ui.** Use the ready-made primitives for button, input, dialog, dropdown, table, form, etc.; don't reinvent them.

5. **Accessibility (WCAG 2.1 AA).** Semantic HTML; accessible names on interactive elements (label/aria-label); keyboard accessibility and visible focus; `aria-label` on icon-only buttons; `<label htmlFor>` on form fields; color must not convey meaning on its own (e.g. include text alongside the color coding for a job's "time remaining").

6. **i18n.** Take user-facing text from an i18n key instead of a hardcoded string (if the project's i18n is set up). If it isn't, collect the text in one place and leave a TODO.

7. **Naming.** File and component in `PascalCase`. Hooks `use-<name>.ts` / `useName`. One file = one main component (+ small helper subcomponents may be in the same file).

8. **Responsive.** Meet the mobile baseline — at 375px nothing overflows, overlaps, or becomes unreachable. Breakpoint-prefix multi-column grids (`grid-cols-1 sm:grid-cols-2 …`), keep wide content in `overflow-x-auto` (the shared `ui/table.tsx` already does), avoid fixed-px widths on layout containers, and scope desktop-only affordances behind `md:`. Internal (`(tenant)`/`(admin)`) UI is desktop-first (mobile = limited support); candidate-portal UI is mobile-first. See [`docs/responsive.md`](../../../docs/responsive.md).

9. **Verify.** Run `pnpm typecheck` (if available). Give a short example of how to use the component.

### Template (adapt as needed)

```tsx
import { cn } from "@/lib/utils";

export interface JobStatusBadgeProps {
  status: JobStatus;
  className?: string;
}

export function JobStatusBadge({ status, className }: JobStatusBadgeProps) {
  const meta = JOB_STATUS_META[status]; // { label, tone }
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
        meta.tone,
        className,
      )}
    >
      {meta.label}
    </span>
  );
}
```

When done, summarize the file path and a usage example.
