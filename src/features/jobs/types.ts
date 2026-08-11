export type JobStatus =
  | "draft"
  | "pending_review"
  | "published"
  | "paused"
  | "closed"
  | "rejected"
  | "archived";

export type WorkModel = "onsite" | "hybrid" | "remote" | "field" | "rotational";

export type SeniorityLevel =
  "intern" | "junior" | "specialist" | "senior" | "lead" | "manager";

/** Çalışma Şekli — employment type (wiki 6.1.1 çalışma-şekli listesi). */
export type EmploymentType =
  | "full_time"
  | "part_time"
  | "project_based"
  | "freelance"
  | "intern"
  | "temporary"
  | "outsource";

/** İlan Kanalı — publishing channel, multi-select (wiki 6.1.1). */
export type JobChannel = "career_net" | "linkedin" | "company_site" | "indeed";

/** İşe Alım Nedeni — reason for the hire (wiki 6.1.1). */
export type HiringReason =
  "growth" | "backfill" | "turnover" | "new_position" | "seasonal";

/** Summary model representing one row in the job posts list (see PRD 01/05). */
export interface Job {
  id: string;
  referenceNo: string;
  title: string;
  department: string;
  location: string;
  workModel: WorkModel;
  seniorityLevel: SeniorityLevel;
  status: JobStatus;
  applicationCount: number;
  /** ISO date; null if not published. */
  deadline: string | null;
  ownerName: string;
}

/** A user granted post-level view access (wiki 6.1.3 Yetkililer). */
export interface JobAuthorizedUser {
  id: string;
  name: string;
  role: string;
}

/**
 * One audit-log entry on the job's history (wiki 6.3). Records are
 * system-generated, immutable, and second-precision. `actorType: "system"`
 * covers auto-publish / auto-save events.
 */
export interface JobHistoryEntry {
  id: string;
  /** ISO datetime, second precision. */
  at: string;
  actorName: string;
  actorType: "user" | "system";
  /** Human-readable action label (Turkish), e.g. "Yayınlandı". */
  action: string;
  /** Changed field label, when the entry is a field change. */
  field?: string;
  oldValue?: string;
  newValue?: string;
  /** Free-text reason/note (required for status changes, wiki 6.1/6.2). */
  note?: string;
}

/** An interview stage assigned to the post (wiki 6.1.4 Mülakat Ayarları). */
export interface JobInterview {
  id: string;
  name: string;
  description: string;
  /** Varsayılan Yetkili — default interviewer (managed in Mülakat Yönetimi). */
  defaultAssignee: string;
  /** Sıra Numarası — order the stage runs in. */
  order: number;
  status: "active" | "draft";
}

/** A past-applicant surfaced by candidate rediscovery (wiki 6.1.5 Önerilen Adaylar). */
export interface RecommendedCandidate {
  id: string;
  name: string;
  /** Eşleşme Puanı — 0–100 match score against this post. */
  matchScore: number;
  /** The prior post the candidate applied to. */
  previousJobTitle: string;
  /** Son Mülakat Aşaması — last interview stage reached. */
  lastStage: string;
  /** Prior outcome, e.g. "Reddedildi" / "Havuzda". */
  status: string;
}

/**
 * Full job post used by the detail page (wiki 6.1). Extends the list summary
 * with the fields spread across the detail tabs: İlan Detayları (6.1.1),
 * Ek Özellikler (6.1.2), Yetkililer (6.1.3), Mülakat Ayarları (6.1.4),
 * Önerilen Adaylar (6.1.5) and Geçmiş (6.3).
 */
export interface JobDetail extends Job {
  employmentType: EmploymentType;
  /** ISO date the post went live; null while not yet published. */
  publishedAt: string | null;
  /** Application deadline time, "HH:mm"; null if not published. */
  deadlineTime: string | null;
  channels: JobChannel[];
  hiringReason: HiringReason;
  /** Engelli İlanı — designated as a disability-inclusive post. */
  isDisabilityPost: boolean;
  /** SEO slug used to build the public candidate-facing URL. */
  slug: string;
  /** İlan açıklama / detay — editable rich text (stored as HTML or plain text). */
  description: string;
  /** Ek Özellikler — hidden scoring criteria, never shown to candidates (6.1.2). */
  hiddenCriteria: string;
  interviews: JobInterview[];
  recommendedCandidates: RecommendedCandidate[];
  authorizedUsers: JobAuthorizedUser[];
  history: JobHistoryEntry[];
}
