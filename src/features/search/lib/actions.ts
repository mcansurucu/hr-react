/** Keys under the `search.actions` i18n namespace. */
export type SearchActionKey =
  | "newJob"
  | "newCandidate"
  | "scheduleInterview"
  | "openNotifications"
  | "inviteUser";

/** A quick action surfaced in the palette (wiki 15 §Aksiyon Araması). */
export interface SearchAction {
  id: string;
  /** Key under the `search.actions` namespace — resolved via t() at render. */
  labelKey: SearchActionKey;
  href: string;
}

/**
 * Static quick actions. Targets point at the nearest existing route today;
 * dedicated create routes (e.g. /jobs/new) don't exist yet, so "create"
 * actions land on the relevant list until those forms are built.
 */
export const SEARCH_ACTIONS: SearchAction[] = [
  { id: "new-job", labelKey: "newJob", href: "/jobs" },
  { id: "new-candidate", labelKey: "newCandidate", href: "/candidates" },
  {
    id: "schedule-interview",
    labelKey: "scheduleInterview",
    href: "/calendar",
  },
  {
    id: "open-notifications",
    labelKey: "openNotifications",
    href: "/notifications",
  },
  { id: "invite-user", labelKey: "inviteUser", href: "/settings/users" },
];
