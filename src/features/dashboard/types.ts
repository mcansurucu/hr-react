/**
 * Dashboard domain types. Product: wiki/12-ana-sayfa-dashboard.md
 */

export type TrendDirection = "up" | "down";

/** Whether the change is desirable in context (a11y: never rely on color alone). */
export type TrendTone = "positive" | "negative" | "neutral";

export type MetricDisplayValue =
  | { kind: "text"; value: string }
  | { kind: "days"; count: number }
  | { kind: "minutes"; count: number }
  | { kind: "percent"; count: number };

export type DashboardMetricKey =
  | "newApplications"
  | "activeApplications"
  | "offerPending"
  | "avgTimeToHire"
  | "upcomingInterviews"
  | "completedInterviews"
  | "noShowRate"
  | "avgInterviewDuration";

export interface DashboardMetric {
  /** Stable key for i18n: dashboard.metrics.<key> */
  key: DashboardMetricKey;
  display: MetricDisplayValue;
  trend: {
    direction: TrendDirection;
    /** Absolute percentage points, e.g. 18 for 18%. */
    percent: number;
    tone: TrendTone;
  };
}

export interface DailySeriesPoint {
  /** Day of month label shown on the axis (1–30). */
  day: number;
  value: number;
}

export type AnalyticsSeriesKey = "applications" | "interviews";

export interface AnalyticsChart {
  id: AnalyticsSeriesKey;
  /** i18n key under dashboard.charts.<id>.title */
  titleKey: AnalyticsSeriesKey;
  series: DailySeriesPoint[];
  metrics: DashboardMetric[];
  yMax: number;
}

export interface DashboardSummary {
  charts: AnalyticsChart[];
}
