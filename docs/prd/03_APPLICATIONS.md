# 03 — Applications (+ Application Report)

> Source: wiki 7 (README), 7.1 (Application Report). Job Offer (7.2) and References (7.3) are out of scope for this wave (7.2 = a dependency).

## 1. Overview & Scope

Applications is the ATS's main working area: the HR team manages candidates together by stage, date, source, owner, interview status, and offer process.

**Two views:**

- **Central Applications page** (main menu): defaults to **all applications**; narrowed with a job post filter, and the full list returns when the filter is removed. The application **detail** (7.1) is opened from here.
- **Job-post-based view** (existing, preserved): on the Job Posts screen, applications open in a **popup**; for detail, it redirects to the central page.

**Critical concept:** the records on this screen are **not candidates, but applications** — an application = an event linking a candidate to a job post. If the same candidate has applied to different job posts, each is a **separate application + separate report**.

## 2. Screens & Fields

### 2.1 Applying Candidates Table — default columns

Checkbox (row + "select all") · Full Name (clickable → report 7.1) · Phone · Application Date · Position Applied For (only in the all-applications view) · Application Stage · Application Detail Status · Interview Result · Job Match Score (empty if none) · Actions (view CV, add note) · Favorite (star/heart; filterable) · Application ID.

**Selectable columns:** Email · Location · Application Source · Last interaction date · Interview date · Has/no note · CV view status · Wait time.

### 2.2 New Application Indicator

"5 new applications" — those that arrived **after the last time the user viewed the job post**. When clicked, they are highlighted **or** only the new ones are filtered.

> **KB-03a:** highlighting or only-new? (undecided)

### 2.3 Search

Searchable: First Name · Last Name · Phone · Email · Application ID. **Turkish character normalization** ("Ayse" → "Ayşe"). "Smart Suggestion" is optional/debated.

### 2.4 Filtering

Application stage · Application date · Interview result · Match score range · Candidate source · CV review status · Last interview date · Assigned HR specialist · Last action date · Department. Multiple criteria; "Clear Filters" default. Detailed on the central page; on the job post popup, only the most important filters.

### 2.5 Bulk Operations

Active on ≥1 selection. Operations: change stage · bulk email (which email is in the detail popup: rejection/reminder) · export · (bulk move to negative, transfer — to be addressed separately). Supports list + kanban. If nothing is selected, a warning.

### 2.6 View & Pagination & Export

List / Kanban view. Pagination: 10/20/50 per page; "1–10 of 248 total applications"; direct page number entry. Export: Excel/CSV/PDF, with the applied filter, **limited by permission (KVKK)**.

## 3. Stage / Status / Interview Result

Three separate concepts/columns:

- **Application Stage:** the stage the candidate is in; changeable; **order is not required**, one can jump to the desired stage. Default stages: Application received · Phone Interview · Online Interview · Face-to-Face Interview · Technical Test · Reference Check · Online Appointment · Job Offer. **The Job Offer stage is fixed**, comes as default in all processes, and opens a **popup** (7.2, later wave).
- **Application Detail Status (application status):** a separate column.
- **Interview Result (final status):** a separate column; entered from the popup.

> **KB-03b:** the "let status-state-result be used the same" note ↔ 3 separate columns in the table; the relationship must be clarified.

### Show/Hide Negatives

- **Default:** only those in the active process; negative/rejected are hidden.
- **"Show Negatives"** filter → negatives included + a visible label ("Negative applications included"); clearly distinguished from the status column.
- Can be moved to negative **at any stage** (including CV, and at the first stage).
- A negative application is **not deleted**; if moved back to an active stage, it reappears in the default list.

## 4. Interview Result Popup

Opening: the "Interview Result" in the table or the interview stage within the report. Common/consistent for all stages.
**Fields:** Full Name · Relevant Position · Application Stage · Interview Result · Interview Result Code · Note.

- The default stage = the candidate's **latest stage**; notes for past stages can also be entered via the dropdown.
- **Interview result (default):** Positive · Negative · Reserve · Blacklist.
- **Result codes:** the tenant defines them from System Settings → Definitions (the definition screen is out of scope for this wave; the application side **consumes** them).
- Behavior: when a result is selected, the "result code" + "note" fields become active.

## 5. Match Score (⚠️ D4)

- A **percentage score** showing suitability for the job post; empty if there is no rating.
- **Must be explainable:** clicking the score shows the criterion breakdown; the score is not decisive on its own. On the candidate profile, the parameters + the awarded scores are visible.
- 7.1 CV Evaluation breakdown (0–100, weighted): technical competency · experience · education · soft skills · certification · location match · language match → overall score + summary. If empty/0, a reason ("CV evaluation not completed" / "CV could not be read" / "Job post criteria undefined").

> **D4:** the calculation inputs + algorithm are undefined. **KB-03c:** the "Awaiting evaluation" state is proposed in one place and cancelled in another — a clear decision is needed.

## 6. User Stories → Acceptance Criteria

- **S1** all applications to a job post in one table → AC: behavior with the job post filter selected/removed; §2.1 columns.
- **S2** search by first name/last name/phone/email → AC: match + Turkish normalization; if none, "No candidate found matching your search."; the full list on clearing.
- **S3** change stage from the table → AC: selectable stages; "Application stage updated successfully."; a confirmation modal at a critical stage; a message on error; in a bulk operation, an exclamation mark on the erroneous row (stays until corrected).
- **S4** interview result + match score on the same screen → AC: two columns together; a breakdown on clicking the score.
- **S5** multi-select + bulk operation → AC: active on ≥1 selection; only the selected applications; a warning if nothing is selected; a confirmation modal on bulk rejection/stage change.
- **S6** from a row to detail → AC: click the candidate name → report (7.1) popup.
- **S7** negatives hidden by default · **S8** "Show Negatives" includes + label · **S9** move to negative at any stage · **S10** negatives are accessible via filter without being deleted (auditability).

## 7. Flows (happy + error)

- **Search:** enter → matches (Turkish normalization) → the full list on clearing. Error: "No candidate found matching your search."
- **Filtering:** Filter → panel → stage/result/score range → apply. Error: "No application matching the selected criteria." "Clear Filters" → default (positives).
- **Changing stage:** stage in the row → select → save → success message. Critical stage (Negative/Hired/Offer accepted): a confirmation modal. Error: "Application stage could not be updated." Stage history is in the application detail.
- **Adding a note:** Actions → Add Note → stage+note modal (current stage default) → enter → Save → "Note added successfully." Empty note: "Please enter note text."
- **Bulk operation:** select ≥1 → Bulk Operations → e.g. "Change Stage" → modal with the selected count → new stage → Save → "Selected applications updated successfully." A warning if nothing is selected.
- **Export:** (filter/search) → Export → file → "Applications exported successfully." If there are no records, "No applications to export." Blocked if unauthorized.
- **Going to detail:** click the candidate name → report popup. Error: "Application record not found or you do not have access."
- **Records per page:** select → the table reloads. Error: "Records could not be loaded."

## 8. Non-Functional Requirements

- **RBAC / scope:** the HR specialist sees only the applications for the **job posts they own/are authorized for**; the HR manager, a broader set/all; the department manager, only the evaluation/decision information open to them.
- **Tenant isolation:** every query is per tenant.
- **KVKK / masking (⚠️ D5):** phone, email, CV, notes, results, offer/salary = sensitive; access is role-based. A masking matrix must be defined.
- **Export permission:** not every user can export candidate data/a PDF.
- **Performance:** pagination/search/filtering are **server-side**; loading all records to the client is prohibited.
- **Soft-delete / no data loss:** a negative application is hidden but not deleted; stage history is preserved.
- **A11y:** stage/result statuses use color **+ text**; icon-only actions have `aria-label`+tooltip; the table is keyboard-operable; a keyboard alternative for kanban drag-and-drop.
- **i18n:** columns, stage/status/result labels, and messages are i18n; dates in the tenant's time zone.

## 9. Dependencies

7.1 Application Report (detail popup) · 7.2 Job Offer (Job Offer stage popup — later wave) · Interview module (result/code/note) · Candidate Profile (04, name click + match parameters) · Job Posts (01, job-post-based popup + new-application counter + filter) · System Settings→Definitions (result codes) · Notifications + Dashboard · Permissions/Roles/Departments (Foundation, masking + export permission).

## 10. Pending Decisions

- ✅ Closed: **D4** match score structure (Foundation §8) · **D2** data model (`05_DATA_MODEL.md`). **D5** KVKK masking is **out of scope for this wave** (unmasked for authorized users).
- **Remaining (non-blocking):** **KB-03a** new-application indicator behavior · **KB-03b** stage/status/result relationship · **KB-03c** "Awaiting evaluation" · search by Application ID · kanban stage behavior · final stage list · bulk move-to-negative + Transfer flows.
- **7.1 report (remaining):** overall score automatic/manual? timeline navigation? does the interviewer see only their own area? PDF fields? location of "Go to Candidate Profile"?

**Build readiness:** since the blocking decisions are closed, the table/search/filter/pagination/bulk-operations, show-hide negatives, stage change, and match score display (with the §8 structure) can be started. The offer flow (7.2) is a later wave. The raw calculation of the score will be clarified in engineering.
