# 02 — Job Post Creation

> Source: wiki 6.1 (README) + 6.1.1 (Job Post Details + work model/type/seniority lists), 6.1.2 (Additional Criteria), 6.1.3 (Authorized Users), 6.1.4 (Interview Settings), 6.1.5 (Fetch Suggested Candidates). Job post list/state machine: [`01_JOB_POSTS.md`](01_JOB_POSTS.md).

## 1. Overview & Scope

Job post creation/editing moves from the old popup structure to a **full-page** flow: a step-by-step, manageable interface; **data-loss prevention with event-based auto-save**; a draft/approval/publish lifecycle. Sub-sections: Job Post Details, Additional Criteria, Authorized Users, Interview Settings, Fetch Suggested Candidates.

**Boundary notes:**

- Interview **definitions** are created in Interview Management; here they are only **assigned** (6.1.4).
- Operational permissions come from RBAC; the **Authorized Users** tab only grants **job-post-level view access** (6.1.3).
- The **configuration** of the approval flow is in System Settings (6.2).

## 2. Job Post Details Form (6.1.1)

**Fields:** Reference Number (auto-incrementing, system-generated) · Job Post Title · Position Location (City/District) · Work Model · Work Type · Seniority Level · Job Post Owner · Department · Job Post Channel (Kariyer.net/LinkedIn… **multi-select**) · Hiring Reason (Backfill/Turnover/Growth…) · Disability Posting · Application Deadline Date · Application Deadline Time · Job Post Description/Detail · Final URL (the SEO URL is system-generated: `https://hr.humanore.com/<tenant>/Jobs/<slug>`, copied from the detail).

**Detail screen actions:** Save as Draft · Send for Review / Publish · Update (after publishing) · Preview · Copy · Change Status · Active/Inactive.

### Enum Lists

- **Work Model:** Office · Hybrid · Remote · Field · Rotational · (Flexible — optional).
- **Work Type:** Full-Time · Part-Time · Project-Based · Freelance · Intern · Temporary/Seasonal · Outsource.
- **Seniority Level:** Intern · Junior · Specialist · Senior · Lead · Manager · Senior Manager · Director · VP · C-Level. _(KB: the label should be customizable per tenant — the mechanism is undefined.)_

## 3. Additional Criteria — "Candidate Criteria That Will Not Appear in the Job Post" (6.1.2)

- A single **text field** (with an example placeholder).
- **Not shown to the candidate;** used only in the CV matching/scoring engine (to reduce legal risk).
- The tenant customizes it. **Version-based:** the current criteria apply to new candidates, the old criteria to existing candidates.

## 4. Authorized Users (6.1.3)

- Authorized User List (**multi-select**); Add / Remove (confirmation on removal).
- Grants **view** access only; does not confer edit/publish permission.
- The HR owner who created the job post is **automatically** authorized.
- When the job post is copied, the access list is carried over to the new job post.
- Changes are written to the audit; they are reflected at the same level as the main permission screen.

## 5. Interview Settings — Assignment to a Job Post (6.1.4)

- Interview List: selection from the interviews defined in Interview Management. "Add Interview" · "Create New Interview" (→ redirects to Interview Management).
- Job Post Interview Process card: Interview Name · Description · Default Authorizer · Order No · Status.
- Card actions: **reorder (drag-and-drop)** · remove · detail. An authorizer change is only from Interview Management.
- Multiple interviews can be assigned to one job post; ordering is per job post; changes use auto-save + audit.

## 6. Fetch Suggested Candidates (6.1.5)

- A tab in the job post detail; the "Fetch Suggested Candidates" button scans past application data.
- **Filter panel:** past job post applied to · application date · application status · rejection reason · last interview stage.
- Next to each candidate, a **Match Score (%)**; a candidate summary popup (CV, interview results, past notes, rejection reasons).
- **Transfer:** single/multiple/bulk → "Transfer Candidates to the Job Post".
- **Duplicate check required:** application to the same job post / active application / **blacklist** check; blacklisted candidates are not suggested by default. The transferred candidate's old application is not deleted.

> **KB:** the match score algorithm (input + calculation) is undefined → **D4**.

## 7. Status Change Popup

Reason: Hiring completed · Budget · Hiring put on hold · Need no longer exists · Organizational Change · Erroneous posting · Other. **Required description** → to the audit (who changed it, date/time, rationale, status, approver if any). _(For the canonical machine, see 01 §3 / D3.)_

## 8. User Stories → Acceptance Criteria

- **S6 create on a separate page** → AC: full-page, no popup.
- **S7 auto-save** → AC: without a manual save, event-based auto-save writes a Draft; no data loss on page refresh/session close; continues from where it left off.
- **S8 status reason** → AC: on a status change, a required reason + description, to the audit.
- **S9 preview** → AC: "Preview" opens the job post in the candidate view.
- **S10 send for review** → AC: if approval is enabled, "Send for Review" → "Pending Review" + notification to the approvers.
- **S11 hidden criteria** → AC: the text is not shown to the candidate; included in scoring; version-based evaluation is preserved.
- **S12 job-post-level view access** → AC: multi-select add/remove; message + audit; view access does not grant operational permission; the creator is automatically authorized; carried over on copy.
- **S13 interview assignment/ordering** → AC: only defined interviews; multiple assignment; per-job-post order; auto-save + audit.
- **S14 suggested candidate** → AC: a scored list; duplicate/blacklist check on transfer; the old application is preserved.

## 9. Flows

- **Creation:** "Create Job Post" → empty form → enter the information → auto-save in the background (Draft) → "Save as Draft" or "Send for Review/Publish".
- **Publishing:** complete → "Send for Review/Publish" → is approval enabled? → if enabled "Pending Review", otherwise "Published" → "Job Post Published" notification.
- **Update:** enter a published job post → edit → "Update" → **if approval is enabled it goes back to "Pending Review"** (D3.2), otherwise it is updated directly → "Job Post Updated". While awaiting approval, the live job post stays visible.
- **Suggested candidate transfer:** "Fetch Suggested Candidates" → scored list → select → "Transfer Candidates to the Job Post" → duplicate check → eligible ones are transferred.

## 10. Non-Functional Requirements

- **RBAC:** the permission to create/edit/publish depends on the role; the Authorized Users tab is view-only.
- **Tenant isolation:** the job post + additional criteria + authorized users + interview assignment are per tenant.
- **KVKK:** additional criteria are not shown to the candidate; the history is preserved on suggested-candidate transfer.
- **Performance:** auto-save is **event-based** (not continuous polling); the suggested-candidate scan is server-side.
- **A11y:** the multi-step form is keyboard-navigable; every field is labeled; error messages are associated with the field; required fields are marked programmatically.
- **i18n:** all labels/enums/placeholders are i18n; job post content is created separately per language by the tenant (Foundation §4).

## 11. Dependencies

Interview Management (interview definitions) · Applications & Candidate Scoring (6.1.2 hidden criteria + 6.1.5 matching, blacklist) · Permissions/Roles/Departments (Foundation) · Approval Flow (System Settings) · Notification Center · User/directory data (owner/authorizer/approver selection).

## 12. Pending Decisions

- ✅ Closed: **D2** (data model → `05_DATA_MODEL.md`), **D3** (state machine/rejection/update — see 01), **D4** (match score structure → Foundation §8).
- **Remaining (non-blocking):** seniority level label customization mechanism · copy scope (are interviews/additional criteria included?) · auto-save + approval/publish **versioning** interaction (backend decision).

**Build readiness:** since D2/D3/D4 are closed, the form, fields, enums, auto-save, status transitions, and approval flow can be started. The raw calculation of suggested-candidate scoring (D4 §8 "open/non-blocking") will be clarified in engineering.
