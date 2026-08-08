# 04 — Candidates & Candidate Profile Page

> Source: wiki 8 (README), 8.1 (Candidate Profile Page). Reference: 5.2 (candidate-side profile fields), 0.1 glossary.

## 1. Overview & Scope

The Candidates page is under the Tenant (Internal User) IA; it is used by the HR Specialist/Manager and the authorized recruiting team.

**Core concepts:**

- **Candidate = a central, independent record representing a person** — not tied to a job post/application; stored independently in the system for a long time.
- One candidate can apply to **multiple job posts**. **Candidate ≠ Application** (an application = a process).
- **Candidate Pool = the Candidates page** (glossary; the term "Candidates" is preferred).
- **CV relationship:** a candidate can have **multiple CVs** (each with a **CV ID**). **Applications are linked not directly to the candidate, but to the relevant CV.** Despite multiple CVs, the candidate appears **once** in the list.

## 2. Screens & Fields

### 2.1 Candidates List

- **Filters:** Start/End date (last updated) · Recruiting Specialist · Job Post Name · Global search · Starred Candidates · AI (Yes/No) · Last Interview Result · Interview Stage · Interview Method · Last Interview Score · Match score.
- **Saved Templates:** Full Report (all columns) · user templates · New Template.
- **Column selection panel (grouped):**
  - _Candidate Information:_ First Name · Last Name · Phone · Email · Education · Position on CV · Certifications · Foreign Language · Employed/Not Employed · Address · City/District · CV Count · Last Used CV · Last CV Update.
  - _Last Application Information:_ Application Source · Recruiting Specialist · Job Post Name · Job Post No · Average Match Score · Salary Expectation.
  - _Last Interview Information:_ Stage · Method · AI · Result · Score · Date · Result Code · Description.
  - _Functions:_ Select All · Clear · Save · Export to Excel.
- **Free search:** across all columns; especially First-last name, Phone, Email, LinkedIn URL, Job post ref no, Application ID. Turkish normalization (Ayşe→Ayse), case-insensitive.
- Clicking a row → **Candidate Profile page**.

### 2.2 Candidate Profile Page (tabbed; left **sticky** info panel; default **Overview**)

- **Overview:** Photo · Full Name · Phone · Email · Location · LinkedIn · Total Experience · Assigned HR Specialist · Match Score · Last Application Job Post · Current Process Status · Last Contact · Last Notes.
- **Applications:** Position · Job Post Name · Salary expectation · Application Date · Source · Stage · HR Specialist · Last interview method/result · Application CV. Clicking a record → **Application Report** (03).
- **Résumé:** Current CV (preview + download) · Education · Location · Work Experience · Technical Skills · Certifications · Foreign Language.
- **Interviews:** Date · Result · Match score · Method · Participants · Evaluation Score · Result Code · Notes.
- **Notes:** Content · Related interview stage · Created By · Creation/Update Date.
- **Communication History:** Date · Email sends · Interview invitations (type, email sent, date, subject). As **automatic from system integrations** as possible.
- **Activity Log:** candidate created/updated, CV uploaded/updated, application made, interview created, note added → who performed it, date, time, description.

> **KB-04a:** References, Projects, and Hobbies on the candidate side (5.2) are not counted in the recruiter Résumé tab — will they be shown?

## 3. User Stories → Acceptance Criteria

- **S1** filter candidates who applied to a specific job post → AC: select job post + Filter → only those who applied to that job post; server-side.
- **S2** rediscover past candidates → AC: even without an application/job post, they are listed and searchable in the pool (an independent entity).
- **S3** status of candidates in the interview process → AC: last interview result/stage/method/score columns + filters.
- **S4** export to Excel → AC: with the applied filter + selected columns; the file downloads; if the table is empty, "Excel could not be generated".
- **S5** quick evaluation without going to detail → AC: basic information in the row with selectable/templatable columns.
- **S6** view all of a candidate's CVs → AC: CVs in the profile; the CVs used in applications are reviewed separately. _(Old CV versions cannot be viewed — decision.)_
- **S7** see all past applications → AC: the Applications tab shows past+current+expired; each record redirects to the Application Report.
- **S8** résumé + interview results → AC: the relevant tabs; CV preview/download.
- **S9** see notes → AC: Notes can be seen by the entire recruiting team; with stage/creator/date.
- **S10** communication history → AC: date/email/invitations; if none, "No communication record found."
- **S11** auditability → AC: the Activity Log is chronological, with user/date/time/action; **immutable**; stored **indefinitely**.

## 4. Flows (happy + error)

- **Search & filtering:** the list loads → date/specialist/job post → Filter → result. Error: "No matching record found."
- **Filter template:** panel → check columns → New Template → name → Save ("Template created"). Empty name: "Template name cannot be empty". Deletion: confirmation ("...are you sure?") → "Template deleted successfully".
- **Column management:** panel → check → the view updates.
- **Export to Excel:** filter → Export to Excel → downloads. If empty, "Excel could not be generated".
- **Free search:** text → instant results. If none, "No matching record found."
- **Opening the profile:** click the row → the **Overview** tab.
- **Going to application detail:** Applications tab → click a record → Application Report.
- **Interview / Communication / Activity:** the relevant tab → list; if none, the relevant "…not found" message.

> **KB-04b:** **The note create/edit/delete flow is undefined in the wiki** — the Notes tab has fields but there is no creation step, and no permission for who edits/deletes.

## 5. Non-Functional Requirements

- **RBAC:** tenant internal users only. Export to Excel is in the HR manager story — the role boundary of the export permission must be clarified. Notes can be seen by the whole team.
- **Tenant isolation:** all candidate/application/CV records are filtered by tenant + permission.
- **KVKK (⚠️ D5):** candidate data is within KVKK scope; **anonymization and deletion processes must be defined separately**; when a candidate is deleted, applications are preserved by being **anonymized**; the role-based masking matrix is undefined.
- **Performance:** filtering/sorting/pagination are **server-side**; performant with **at least tens of thousands** of candidate records.
- **Candidate uniqueness:** appears once in the list despite multiple CVs.
- **Immutability:** activity logs are immutable, indefinite.
- **A11y:** tabs are keyboard-operable; the sticky panel does not break focus; CV preview is accessible; status uses color **+ text**.
- **i18n:** column/tab/label are i18n; dates in the tenant's time zone.

## 6. Dependencies

Applications (03, "Applications" tab → report; Application ID search) · Interviews (stage/method/result/score) · Candidate Pool (= this page) · CV Management (Candidate↔CV 1-N, Application↔CV; preview/download) · Offers (the candidate side has "My Offers", but the recruiter-side offer visibility is **undefined** — a potential gap) · AI/Match Score module (filter + score source, **D4**) · Permissions (Foundation, RBAC + email integration).

## 7. Pending Decisions

- ✅ Closed: **D2** data model (`05_DATA_MODEL.md`; Candidate/CV/Application/Note/Interview/Communication/Activity defined) · **D4** match score structure (Foundation §8). **D5** KVKK masking/anonymization is **out of scope for this wave** (unmasked for authorized users; required before production).
- **Remaining (non-blocking):** **KB-04a** recruiter Résumé scope (Reference/Project/Hobby) · **KB-04b** note creation flow + permission · default CV selection · export permission role · manual entry of communication history · Interview Stage filter source · whether global search searches notes · the definition source of Starred/AI/Match · recruiter-side offer visibility.

**Build readiness:** since the blocking decisions are closed, the list (filter/column template/search/Excel/server-side pagination) and profile tabs can be started. Once the note flow (KB-04b) and default CV selection are clarified, Notes/Résumé are completed; in the MVP, personal data is unmasked for authorized users (D5).
