import type { DashboardSummary } from "../types";
import { APPLICATION_CHART, INTERVIEW_CHART } from "../constants";

/**
 * Dashboard summary for the tenant home page.
 * TODO: filter by current tenant + RBAC (wiki 12 — role-personalized widgets).
 */
export async function getDashboardSummary(): Promise<DashboardSummary> {
  return {
    charts: [APPLICATION_CHART, INTERVIEW_CHART],
  };
}
