import {
  BarChart3,
  Briefcase,
  Calendar,
  House,
  Inbox,
  ScrollText,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react";

/**
 * Keys under the `nav` i18n namespace (messages/*.json). Kept in sync with that
 * namespace; the `nav` prefix is applied by the consumer's useTranslations("nav").
 */
export type NavKey =
  | "home"
  | "calendar"
  | "jobs"
  | "applications"
  | "candidates"
  | "reports"
  | "contracts"
  | "settings";

export interface NavItem {
  /** i18n key within the `nav` namespace — resolved to a label at render time. */
  labelKey: NavKey;
  href: string;
  icon: LucideIcon;
}

/**
 * Internal user sidebar — flat structure (no accordion), wiki 4.1 information architecture.
 * The order is the same for all roles; items will be hidden per RBAC later (wiki 4.1 Notes).
 * Labels are i18n keys (wiki 17) resolved via the `nav` namespace at render time.
 */
export const MAIN_NAV: NavItem[] = [
  { labelKey: "home", href: "/", icon: House },
  { labelKey: "calendar", href: "/calendar", icon: Calendar },
  { labelKey: "jobs", href: "/jobs", icon: Briefcase },
  { labelKey: "applications", href: "/applications", icon: Inbox },
  { labelKey: "candidates", href: "/candidates", icon: Users },
  { labelKey: "reports", href: "/reports", icon: BarChart3 },
  { labelKey: "contracts", href: "/contracts", icon: ScrollText },
  { labelKey: "settings", href: "/settings", icon: Settings },
];

export function getNavItem(key: NavKey): NavItem {
  const item = MAIN_NAV.find((entry) => entry.labelKey === key);
  if (!item) throw new Error(`Unknown nav key: ${key}`);
  return item;
}
