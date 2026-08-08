# 01 — Job Posts (List, Lifecycle, Approval, History)

> Source: wiki 6 (README), 6.2 (Approval Mechanism), 6.3 (Job Post History). The job post creation form is in a separate file: [`02_JOB_POST_CREATION.md`](02_JOB_POST_CREATION.md).

## 1. Overview & Scope

The Job Posts screen is the **main management area** for the tenant's recruitment operation: the central list of open positions, their filtering, status tracking, and monitoring of application volume. It is per tenant — a user only sees and acts on the job posts they are **authorized** for.

**Scope:** list table + filters, job post state machine, approval mechanism (6.2), job post history/audit (6.3).
**Out of scope:** the creation/editing form (→ 02), application details (→ 03).

## 2. Screens & Fields

### 2.1 Job Posts List Table — columns

Reference Number · Job Post Title (click for preview) · Position Region · Work Model · Seniority Level · Work Type · Publish Date · Job Post Status · Hiring Owner (default = the person who entered the job post) · Application Count (clickable → applications popup) · Remaining Time (days, color-coded) · Department.

**Remaining Time color rules** (color **+ text**, not color alone — a11y):

- Green: >7 days · Yellow/Orange: 3–7 days · Red: 0–3 days · Gray: not published.
- Label: "15 Days Left" / "3 Days Left" / "Expired". Calculation = job post end date − today.

**List actions:** only **Edit** in the row. Preview = clicking the title. The old "Actions" column was removed; other actions were moved to the job post detail.

### 2.2 Filters

Date Range (publish) · Job Post End Time (3/7 days) · Job Post Owner · Reference No · Job Post Title · Position Region · Work Model · Seniority Level · Work Type · Disability Posting · Job Post Status · Department.

### 2.3 Application Count behavior

Numeric + clickable. Clicking opens the **applications popup**; in the popup, "View in Detail" → redirects to the Applications screen (job-post-specific) (see 03).

> **KB-01a:** Which candidate fields are shown in the popup? (6 open questions)

## 3. Job Post State Machine

> ✅ **DECISION (D3): The canonical state machine is fixed.**

**Status enum:** `Draft` · `Pending Review` · `Published` · `Paused` · `Closed` · `Rejected` · `Archived`.
_(The former "Approved" and "Sent Back/Inactive" intermediate states were removed for simplification.)_

**Transitions:**

- (new) → **Draft**: auto-save or "Save as Draft".
- Draft → **Pending Review**: "Send for Review" (if approval is enabled).
- Draft → **Published**: "Publish" (if approval is disabled, directly).
- Pending Review → **Published**: when the final approval is completed (auto-published according to the publish date).
- **Pending Review → Draft**: the approver **rejects** → the job post **automatically returns to Draft** (rejection note required, owner notified). The owner corrects it and resubmits for review. **[D3.1]**
- **Published + edit → Pending Review**: when a published job post is edited and "Update" is clicked (if approval is enabled), it **goes back for review**; the current publication stays visible until approved. If approval is disabled, it is updated directly. **[D3.2]**
- Published → **Paused / Closed / Archived**: change status (reason + description required).
- Paused → **Published**: "Activate".
- Any → **Copy**: produces a new Draft (the access list is carried over).

> **`Rejected` status:** since in the MVP standard approval flow a rejection returns to **Draft** (D3.1), the `Rejected` status is kept **reserved** — it may be used later for permanent/manual rejection scenarios; it produces no active transition in this wave.
> **Visibility during an update:** the pending-review revision of a published job post is kept as a separate draft/version; the live job post is not disrupted (versioning detail is a backend decision).

## 4. Approval Mechanism (6.2)

- Per tenant, **configurable**: single/multi-stage, role-based or user-based approval. The **definition** of the approval flow is in System Settings (out of scope for this wave; the job post side is a **consumer** of approval).
- The "Use Job Post Approval Process" parameter is per tenant; if disabled, the job post is published directly.
- Approver actions: **Approve · Reject** (a description/rejection note is **required** on Reject).
- **Reject → the job post automatically returns to Draft** (D3.1); the owner corrects it and clicks "Send for Review" again. After the revision, approval **starts over** (KB-01b closed: from the start).
- When the final approval level is completed, the job post is auto-published (according to the publish date).
- **If a published job post is edited** (if approval is enabled), it goes back to "Pending Review" (D3.2).
- All approval actions are written to the audit **immutably** (user, type, note, date/time, previous/next status); notifications for sent-for-review/approved/rejected are sent.

## 5. Job Post History / Audit (6.3)

- **Table:** Action Date (to the second) · Performed By · Action Type · Changed Field · Old Value · New Value · Description · Source (User/System) · IP (optional, hidden in the interface).
- **Filters:** date, user, action type, changed field, status changes, approval actions, permission changes, interview setting changes.
- Action Detail Panel + **Timeline** (critical events in order).
- Records are **created automatically, cannot be edited/deleted**; system actions are under the "System" user.

> **KB-01c:** Audit retention period? Is timeline visibility role-based? (Export is not in this version — decided.)

## 6. User Stories → Acceptance Criteria

- **S1 (HR Specialist) lists job posts** → AC: the authorized job posts appear in the table with the §2.1 columns; tenant isolation is applied.
- **S2 clicks the application count to access candidates** → AC: the number is clickable; popup → "View in Detail" leads to the Applications screen.
- **S3 (Department Manager) filters only assigned job posts** → AC: visibility consistent with the Department filter + the RBAC "own department" scope.
- **S4/S5 sees expiring job posts** → AC: Remaining Time color+text; narrowed with the "Job Post End Time" filter (3/7 days).
- **S (status changes are audited)** → AC: every status transition is written to the audit with reason+description.

## 7. Flows

- **Listing & filtering:** enter the screen → (authorized) job posts are listed → select filter → result. If there is no result, an empty state; if unauthorized, no access.
- **Preview:** click the title → the job post opens in the candidate view. _(KB: popup or separate page — conflict in 6.1.)_
- **Listing applications:** Application Count → popup → "View in Detail" → Applications (list/kanban).
- **Status change:** Job Post Status action → reason options (Hiring completed / budget / put on hold / need no longer exists / organizational / erroneous posting / Other) + **required description** → status changes → audit.
- **Approval flow:** Send for Review → Pending Review → **Approve** (auto Published on final approval) **or** **Reject** (auto returns to Draft, rejection note).

## 8. Non-Functional Requirements

- **RBAC:** operational permissions (view/edit/publish/approve) are in the role; the "own department" scope is per the department hierarchy. The Tenant Admin sees all job posts + the audit.
- **Tenant isolation:** all job post/application/audit data is per tenant.
- **Performance:** the list and history use **server-side pagination/filtering/sorting** (not all records are loaded to the client).
- **A11y:** remaining time and status use color **+ text/icon**; the table is keyboard-navigable; filter fields are labeled.
- **i18n:** column headers, status labels, and reason options come from i18n keys; dates in the tenant's time zone.
- **Audit/soft-delete:** status/approval/permission changes are logged immutably; archive = not deletion.

## 9. Dependencies

Job Post Creation (02) · Applications (03, counter+popup+redirect) · Interview Management (job post interview assignment) · Permissions/Departments (Foundation) · Approval Flow configuration (System Settings, later wave) · Notification Center (approval notifications).

## 10. Pending Decisions

- ✅ **D3 closed:** canonical state machine (§3), rejection → auto Draft (D3.1), post-publish edit → re-review (D3.2).
- **Remaining (non-blocking):** **KB-01a** application popup content · **KB-01c** audit retention period + timeline role visibility · preview popup or separate page.

**Build readiness:** since D2 (data model) and D3 (state machine) are closed, the **list, filter, preview, history, and status/approval flow** can be taken into implementation. The remaining questions are parametric.
