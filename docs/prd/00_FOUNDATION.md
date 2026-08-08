# Foundation — Core & Cross-Cutting Features

> Source: wiki 0.1, 0.3, 1.1–1.4, 14, 16, 17. This section does not belong to a single module; it cuts across the whole product and is built **from the start**.

Source-coverage summary: RBAC **complete**, i18n **complete**, Auth **complete but contradictory**, White-Labeling **complete (MVP scope unclear)**, Multi-tenancy **partial (no dedicated page)**, Data Model **incomplete**, Accessibility **no page**.

---

## 1. Multi-Tenancy (Tenant Isolation)

- Multi-tenant architecture: each tenant sees its own data/users/settings in isolation; no cross-tenant sharing.
- **Isolation rule:** every entity **except** `Permission` belongs to a tenant (`tenant_id`). Permission is global/code-fixed.
- Every query/mutation is filtered by **tenant + RBAC**. One tenant's roles/users/departments are not visible in another tenant.
- **Tenant fields:** `id, name, slug, status (active/suspended/cancelled), plan, created_at, updated_at, archived_at`.
- **Super Admin exception:** does not belong to any tenant; lives in a **separate table**, with a separate URL + separate auth. In the impersonate ("view as customer") flow, all actions are written to the audit log under the Super Admin's name. _(The Super Admin panel is out of scope for this wave; the isolation rule is still applied from the start.)_

**Acceptance criteria**

- Any data access cannot go outside the tenant of the user in the session (enforced server-side).
- If a tenant is `suspended/cancelled`, user access is restricted (behavior depends on D-Foundation-1).

---

## 2. RBAC (Permission → Role → User → Department)

**Model**

- **Permission:** an atomic action; **code-fixed**, cannot be added/edited/deleted from the interface, only viewed. `1.1` lists ~90 permissions in 12 categories (an initial proposal, to be finalized → KB-4).
- **Scope:** part of a permission; the same action with a different scope is a separate permission. Defined scopes: **all tenant**, **own department** (+ own-created / own-note, etc. variants).
- **Role:** a permission bundle; belongs to a tenant. Each new tenant is seeded with **default roles**: Tenant Admin, HR Manager, HR Specialist, Department Manager. The Tenant Admin can add custom roles.
- **Only a SINGLE role is assigned to a user** (no multiple roles).
- **Role deletion:** a role with assigned users cannot be deleted; users are moved first. Permanent (no soft-delete).

**Access matrix**

- `1.1 Permissions`: **Super Admin** only (not present in the tenant application).
- `1.2 Roles`, `1.3 Users`, `1.4 Departments`: **Tenant Admin** only.

**User lifecycle (`1.3`)**

- **Adding:** not manual, but by selecting **from the company directory (Microsoft 365 / Google Workspace)** → name+email (+department) auto-filled → select role → save.
- **Invitation:** the system sends an email containing a **magic link**; the first login uses this link.
- **Role change:** effective immediately.
- **Archiving:** login is blocked, all records are preserved (KVKK + audit).
- **Permanent deletion (KVKK):** only under legal obligation; personal data is cleared, actions are anonymized; irreversible.
- **Bulk operations:** bulk role assignment / archiving.

**Departments (`1.4`)**

- Tenant organizational unit; managed only by the Tenant Admin; defined **manually** (the directory is only a suggestion).
- **Hierarchy:** `parent_department_id`.
- User → single department; Job Post → single department. The basis of the "own department" scope.
- **Deletion:** no archiving; cannot be deleted if there are linked users/job posts.

**Acceptance criteria**

- A permission always comes through a role; a permission cannot be assigned directly to a user.
- The "own department" scope is resolved according to the department hierarchy.
- When a new tenant is created, the 4 default roles are automatically created.

---

## 3. Auth (Internal User Authentication)

> ✅ **DECISION (D1): Magic link only.** Internal user authentication is done via a **single method** — there is **no** password-based login, password reset, or social login (Google/LinkedIn). This is based on the rule in `1.3 Users`; the password/social login content in `14` is void.

**Login flow**

- The user enters their email address → the system sends a **single-use + time-limited** magic link to that email → the user logs in by clicking the link.
- The magic link is **single-use**; it is invalid after it is used or expires.
- First login: the user logs in with the invitation magic link and completes their profile (see RBAC user lifecycle).
- **Session:** ends on inactivity; when it ends the user is notified and, after logging in again, is returned to the page they were on if possible.

**Rules**

- Duplicate registration with the same email is not allowed.
- **The same email cannot be used under more than one tenant** (`14` "No" decision; KB-2 closed).
- The Super Admin uses a separate auth flow + separate URL (see §1).

> **Open (parametric, non-blocking):** magic link validity duration and session timeout — an engineering/security decision; can start with reasonable defaults (e.g. link 15 min, session 8 hours / rolling).
> **Note (document error):** `1.3`/`14` refer to "16. Sign In" for auth; the correct one is **14** (16 = White-Labeling).

---

## 4. i18n / Multilingualism (`17` — complete)

**Three layers**

1. **Interface text** — managed by the system; centralized language files (JSON, per language); no text embedded in code; fallback if a translation is missing.
2. **Tenant content** (job post, email template, contract, department name) — the tenant creates it separately for each language; **the system does not auto-translate**.
3. **User language preference** — the user selects it, saved to the profile (independent of the device).

**Rules**

- **MVP languages:** TR (default) + EN. RTL is out of MVP scope, but the infrastructure is RTL-ready.
- **System fallback:** TR.
- **Language detection hierarchy:** user preference → browser `Accept-Language` → tenant default → system fallback (TR).
- **Tenant settings:** default language, active languages, time zone (e.g. Europe/Istanbul), date/number/currency format.
- **Internal user:** language selector in the profile menu; applied immediately.
- **Emails/notifications:** according to the user's language; a separate template for each email type × active language; fallback user→tenant→TR.
- Date/time/number/currency are localized according to the language + the tenant's time zone.
- **Library suggestion:** `next-intl` or `react-i18next` (engineering decision).

**Acceptance criteria**

- No user-visible text is embedded in code; it all comes from an i18n key.
- When the user changes their language, the interface changes immediately and persistently.

---

## 5. White-Labeling (`16` — complete, MVP scope KB)

A separate **"Brand and Visual Identity"** tab under System Settings; settings are **per tenant**; only the tenant admin edits them.

**Customizable surfaces:** logos (main/menu/login/email/candidate/favicon, light-dark), color palette (with contrast checking), internal user screens, candidate screens, 9 email templates, career page, custom domain (later phase).

> **KB-13 (MVP scope):** The wiki proposal for the MVP minimum = **logo + basic color palette + candidate-screen branding + email template**. Domain binding is for a later phase. Business approval required.

_In this wave:_ at the Foundation level, the **theme token infrastructure** (color/logo variables) is set up so that recruiter screens can consume the tenant theme; the full white-label management screen is a later wave.

---

## 6. Data Model (`0.3` — INCOMPLETE, KB-2/D2)

> ✅ **DECISION (D2): The data model was extended.** `0.3` only defined Tenant + User. **All entities** needed for this wave's 4 modules and Foundation (Permission, Role, Department, Job, Application, Candidate, CV, Interview, Note, ActivityLog, AuditLog, MatchScore, etc.) were defined at the field level.

**The full data model is in a separate file:** [`05_DATA_MODEL.md`](05_DATA_MODEL.md).

Summary principles:

- Every entity (except Permission) carries `tenant_id` → tenant isolation.
- For soft deletion, relevant entities have `archived_at`; on KVKK deletion, personal fields are cleared and the record is anonymized.
- For audit, `AuditLog` and the candidate-specific `ActivityLog` are immutable.
- Field types and final relationships are finalized at the backend stage; this document is for **conceptual agreement**.

---

## 7. KVKK & Accessibility

**KVKK (scattered → consolidated)**

- Permanent deletion of a candidate/user only under legal obligation; personal data (name, email, phone) is cleared and actions are **anonymized** ("removed user/candidate").
- Archiving ≠ deletion; the record is preserved for audit.
- KVKK disclosure text + consent checkboxes in the language the candidate sees; the tenant provides the text in each language.
- Candidate personal data is **protected/masked on a role basis**.

> ⏭️ **DECISION (D5): OUT OF SCOPE for this wave.** The role-based **masking matrix** (which role sees phone/email/CV/salary; how masked data behaves on export) will not be defined in this wave. In the MVP, personal data is shown **unmasked to authorized internal users** (access is still limited by tenant + RBAC). Fine-grained masking is deferred to a later wave. _Warning:_ production must not ship without KVKK masking; this is a deliberate MVP shortcut.

**Accessibility (WCAG 2.1 AA — NO page in the wiki, PRD definition)**
All screens in this wave must satisfy the following:

- Semantic HTML; accessible names on interactive elements (`aria-label` on icon-only buttons).
- Full keyboard operability + visible focus.
- Form fields bound with `<label>`; errors with `aria-describedby`+`aria-invalid`.
- Contrast ≥ 4.5:1; **meaning cannot depend on color alone** (e.g. job post "remaining time" and application status use color **+** text/icon).
- Dynamic changes (toast, counter) are announced with `aria-live`.
- `prefers-reduced-motion` is respected.

---

## 8. Match Score Model — D4

> ✅ **DECISION (D4): Structure defined.** The wiki left _how the score is calculated_ undefined. The PRD does not fix the internal NLP/ML algorithm (that is an engineering decision), but fixes the score's **structure, components, weighting model, and explainability rules**.

**Two separate scores:**

1. **Job Match Score (0–100)** — how well an **application** matches the job post. It is calculated at application time by comparing the candidate's relevant **CV** with the job post's criteria (job post fields + `6.1.2` hidden criteria). Shown in the applications table and on the candidate profile.
   - **CV Evaluation sub-components (each 0–100, weighted average):** technical competency · experience · education · soft skills · certification · location match · language match.

2. **Overall Average Score (0–100)** — the candidate's performance **across the entire process**; the **weighted average** of the evaluation steps.
   - **Components:** CV Evaluation · Phone Interview · Online Interview · Technical Test · Face-to-Face Interview · Reference Interview.
   - **Weights are per tenant** and their sum must be **100%** (Interview Settings → "Edit Total Weights"). If the total is not 100%, the Overall Average Score is **not calculated**.
   - A component can be given **0%** weight → it is not included in the calculation.

**Rules (for both scores):**

- **Explainability required:** the score is not decisive on its own. When the score is clicked, the **component breakdown** (each component's score + weight) is shown.
- **Empty/0 states justified:** if no evaluation has been made, the score stays empty and the reason is shown ("CV evaluation not yet completed" / "CV content could not be read" / "Job post criteria not defined" / "No data on the relevant criterion").
- **Versioning:** weight changes affect only **newly** computed results; past evaluation results do not change.
- **Percentage display** + color **+ number** together (a11y).

> **Open (non-blocking):** how each component is converted into a raw score (CV text → 0–100) is an engineering/AI decision; the PRD only fixes the inputs, the weighting model, and the output range. In the MVP, interview component scores can be entered manually by the interviewer (0–100); the CV Evaluation can be automatic or remain in an "awaiting evaluation" state.

---

## 9. Foundation — Decision Status

| Code     | Topic                               | Status                                                                |
| -------- | ----------------------------------- | --------------------------------------------------------------------- |
| D1       | Auth method                         | ✅ **Magic link only** (no password/social)                           |
| D2       | Data model                          | ✅ **Extended** → `05_DATA_MODEL.md`                                 |
| D4       | Match score structure               | ✅ **Defined** (§8)                                                   |
| D5       | KVKK masking matrix                 | ⏭️ **Out of scope for this wave** (unmasked for authorized users)     |
| KB-2     | Same email across multiple tenants  | ✅ No (closed)                                                        |
| D3       | Canonical job post state machine    | ✅ **Closed** — rejection→Draft, post-publish edit→review (see 01/02) |
| KB-3     | Session/link duration               | Parametric (non-blocking)                                             |
| KB-4     | Finalize permission list            | Open (parametric)                                                     |
| KB-5     | Custom role limit/plan              | Open (parametric)                                                     |
| KB-7     | Directory providers + fallback      | Open                                                                  |
| KB-9..11 | Department hierarchy/deletion       | Open (parametric)                                                     |
| KB-12    | i18n candidate URL / RTL / timezone | Open (parametric)                                                     |
| KB-13    | White-Labeling MVP scope            | Open                                                                  |
| WCAG     | Accessibility                       | PRD definition applies (§7)                                           |

**Build readiness:** **All** five blocking decisions are closed (D1 magic link, D2 data model, D3 state machine, D4 match score structure, D5 out of scope). The backend + frontend of the 4 modules can be started. The remaining questions (KB-3/4/5/7/9-13) are parametric and do not block implementation.
