# 05 — Data Model

> Source: extended from wiki 0.3 (Tenant + User); derived from the module requirements of 1.x, 6.x, 7.x, 8.x. It is for **conceptual agreement**; the final field types/indexes/relationships are finalized at the backend stage. It is the output of decision D2.

## Conventions

- **`id`**: uuid (primary key).
- **`tenant_id`**: present on every entity **except** `Permission` → tenant isolation. All queries are filtered by it.
- **Timestamps**: `created_at`, `updated_at`; for soft deletion, `archived_at?` (null = active).
- **KVKK deletion**: personal fields are cleared, the record is preserved → `anonymized_at?` + a "removed" label.
- **`fk`** = foreign key. **`enum(...)`** = a fixed set of values (§7). `?` = optional/nullable.

---

## 1. Foundation & RBAC

### Tenant

`id · name · slug · status enum(active/suspended/cancelled) · plan · created_at · updated_at · archived_at?`

### User (internal user)

`id · tenant_id(fk) · email · name · avatar_url? · role_id(fk) · department_id?(fk) · last_login_at? · status enum(active/archived) · created_at · updated_at · archived_at? · anonymized_at?`

> Auth is magic link only (D1) — there is NO password field. Email is unique within the tenant and globally (the same email cannot be used across multiple tenants).

### SuperAdmin (HumanOre employee)

`id · email · name · created_at · updated_at` — **does not belong to a tenant, a separate table.** Impersonate actions are written to the AuditLog under the Super Admin's name.

### Permission (global, code-fixed)

`key (e.g. "job.view") · category · scope enum(all_tenant/own_department/own_*)` — **NO `tenant_id`**, cannot be changed from the interface.

### Role

`id · tenant_id(fk) · name · description? · is_default bool · created_at · updated_at`

- **RolePermission** (n-n): `role_id(fk) · permission_key(fk)`.
- A **single role** is assigned to a user (User.role_id). A role with assigned users cannot be deleted.

### Department

`id · tenant_id(fk) · name · parent_department_id?(fk, to self) · manager_user_id?(fk) · created_at · updated_at`

- Hierarchy via `parent_department_id`. The basis of the "own department" permission scope. Cannot be deleted if there are linked users/job posts.

---

## 2. Job Posts (Jobs)

### Job (Job Post)

`id · tenant_id(fk) · reference_no (auto-incrementing) · title · location_city · location_district? · work_model enum · work_type enum · seniority_level enum · owner_user_id(fk) · department_id(fk) · channels [enum] (multiple) · hiring_reason enum · is_disability_posting bool · application_deadline_at (date+time) · description (i18n) · slug (SEO URL) · status enum(JobStatus) · created_at · updated_at · archived_at?`

### JobExcludeCriteria (6.1.2 — hidden criteria, versioned)

`id · tenant_id(fk) · job_id(fk) · criteria_text · version · created_at` — not shown to the candidate; feeds into scoring. Version: the current criteria apply to new applications, the old criteria to existing ones.

### JobAuthorizedViewer (6.1.3 — job-post-level view access)

`id · tenant_id(fk) · job_id(fk) · user_id(fk) · created_at` — view only; grants no operational permission. The job post owner is added automatically; carried over on copy.

### JobInterviewStage (6.1.4 — interview step assigned to a job post)

`id · tenant_id(fk) · job_id(fk) · interview_definition_id(fk) · order_index · default_authorizer_user_id?(fk) · status enum(active/passive)`

- The interview **definition** is separate (below); here, the **assignment + ordering** to a job post.

### InterviewDefinition (defined in Interview Management — its screen is out of scope for this wave, but the entity is needed)

`id · tenant_id(fk) · name · method enum(phone/online/technical_test/onsite/reference) · language · position? · seniority_level? · is_default bool · status enum(active/passive)`

### JobApprovalStep (6.2 — approval action)

`id · tenant_id(fk) · job_id(fk) · level · approver_user_id?(fk) · approver_role_id?(fk) · action enum(pending/approved/sent_back/rejected) · note? · acted_at? · created_at`

---

## 3. Applications & Evaluation

### Application — an event linking a candidate to a job post

`id · tenant_id(fk) · candidate_id(fk) · job_id(fk) · cv_id(fk) · application_no · source · stage enum(ApplicationStage) · status enum(ApplicationStatus) · final_result? enum(InterviewFinalResult) · is_favorite bool · applied_at · last_activity_at? · created_at · updated_at`

> An application is linked **not to the candidate, but to the relevant CV** (a candidate may use a different CV in a different application).

### ApplicationStageHistory (stage history)

`id · tenant_id(fk) · application_id(fk) · from_stage? · to_stage · changed_by_user_id(fk) · reason? · created_at` — immutable.

### InterviewResult (interview result — application × stage)

`id · tenant_id(fk) · application_id(fk) · stage enum(ApplicationStage) · result enum(InterviewFinalResult: positive/negative/reserve/blacklist) · result_code_id?(fk) · score? (0–100) · note? · evaluator_user_id(fk) · created_at`

### InterviewResultCode (System Settings → Definitions; the tenant defines it)

`id · tenant_id(fk) · label · created_at`

### ApplicationEvaluation (Match Score — D4)

`id · tenant_id(fk) · application_id(fk) · job_match_score? (0–100) · overall_score? (0–100) · breakdown (jsonb: component→{score,weight}) · computed_at? · pending_reason?`

- **job_match_score** = CV × job post criteria; **overall_score** = weighted component average (weights are per tenant, sum 100%). See Foundation §8.

---

## 4. Candidates & CV

### Candidate — a central, independent person record

`id · tenant_id(fk) · first_name · last_name · phone? · email? · location_city? · location_district? · address? · linkedin_url? · total_experience_months? · is_employed? bool · is_starred bool · assigned_recruiter_user_id?(fk) · created_at · updated_at · archived_at? · anonymized_at?`

> A candidate lives without being tied to a job post/application; appears once in the list despite multiple CVs.

### CV

`id · tenant_id(fk) · candidate_id(fk) · file_url · title? · position? · uploaded_at · is_current bool` — Candidate↔CV **1-N**; each CV is unique. (Viewing old _versions_ is out of scope.)

### Candidate profile sub-records (derived from the CV; read-only on the recruiter side)

- **CandidateExperience:** `id · candidate_id(fk) · company · title · start_date · end_date? · description?`
- **CandidateEducation:** `id · candidate_id(fk) · school · degree · field? · start_year? · end_year?`
- **CandidateSkill:** `id · candidate_id(fk) · name · level?`
- **CandidateCertificate:** `id · candidate_id(fk) · name · issuer? · issued_at?`
- **CandidateLanguage:** `id · candidate_id(fk) · language · level`

> Whether Reference/Project/Hobby will be shown on the recruiter side — KB-04a (open).

### Note (candidate note)

`id · tenant_id(fk) · candidate_id(fk) · application_id?(fk) · stage? · content · created_by_user_id(fk) · created_at · updated_at`

> The note create/edit/delete flow and permission are undefined in the wiki — KB-04b (open).

### CommunicationLog (communication history)

`id · tenant_id(fk) · candidate_id(fk) · type enum(email/interview_invite/...) · subject? · body? · occurred_at` — automatic from integrations as much as possible.

---

## 5. Audit & Activity (Cross-Cutting)

### AuditLog (system-wide; e.g. Job Post History 6.3)

`id · tenant_id(fk) · entity_type · entity_id · action_type · changed_field? · old_value? · new_value? · description? · source enum(user/system) · actor_user_id?(fk) · ip? · created_at (seconds)` — **immutable/undeletable.**

### ActivityLog (candidate-specific activity stream)

`id · tenant_id(fk) · candidate_id(fk) · action · actor_user_id?(fk) · description? · created_at` — immutable, stored indefinitely.

---

## 6. Enums

- **JobStatus** (D3 closed): `draft · pending_review · published · paused · closed · rejected(reserved) · archived` — rejection → `draft` (D3.1); post-publish edit → `pending_review` (D3.2).
- **WorkModel:** `onsite · hybrid · remote · field · rotational · flexible?`
- **WorkType:** `full_time · part_time · project_based · freelance · intern · temporary · outsource`
- **SeniorityLevel:** `intern · junior · specialist · senior · lead · manager · senior_manager · director · vp · c_level`
- **HiringReason:** `backfill · turnover · growth · other`
- **JobChannel:** `kariyer_net · linkedin · ... (tenant/system list)`
- **ApplicationStage:** `received · phone_interview · online_interview · onsite_interview · technical_test · reference_check · online_appointment · job_offer`
- **ApplicationStatus:** application detail status (values to be clarified — KB-03b)
- **InterviewFinalResult:** `positive · negative · reserve · blacklist`
- **CommunicationType:** `email · interview_invite · reminder · ...`

---

## 7. Relationship Summary (conceptual)

```
Tenant 1─* User, Role, Department, Job, Candidate, ...
Role *─* Permission (RolePermission)   ·   User *─1 Role   ·   User *─1 Department?
Department 1─* Department (parent)      ·   Department 1─* Job / User
Candidate 1─* CV        ·   Candidate 1─* Experience/Education/Skill/Certificate/Language/Note/CommunicationLog/ActivityLog
Job 1─* Application     ·   Candidate 1─* Application     ·   CV 1─* Application
Application 1─1 ApplicationEvaluation   ·   Application 1─* InterviewResult / ApplicationStageHistory
Job 1─* JobAuthorizedViewer / JobInterviewStage / JobExcludeCriteria / JobApprovalStep
JobInterviewStage *─1 InterviewDefinition   ·   InterviewResult *─1 InterviewResultCode?
```

## 8. Open Points (non-blocking, clarified in the backend)

- **JobStatus** values were fixed by D3 (§01/§02).
- **ApplicationStatus** enum values (KB-03b) and the stage/status/result relationship.
- Reference/Project/Hobby profile sub-records (KB-04a) — added if needed.
- KVKK masking is not applied in this wave (D5); fields are unmasked for authorized users.
