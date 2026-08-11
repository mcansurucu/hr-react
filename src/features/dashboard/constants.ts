import type { AnalyticsChart, DailySeriesPoint } from "./types";

/**
 * Deterministic pseudo-random in [0, 1) from a seed — keeps demo charts stable
 * across reloads without importing a RNG library.
 */
function hash01(seed: number): number {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function buildSeries(
  length: number,
  base: number,
  amplitude: number,
  seed: number,
): DailySeriesPoint[] {
  return Array.from({ length }, (_, i) => {
    const day = i + 1;
    const wave = Math.sin((day / length) * Math.PI * 2.4) * amplitude;
    const noise = (hash01(seed + day) - 0.5) * amplitude * 0.9;
    const weekendDip = day % 7 === 0 || day % 7 === 6 ? -amplitude * 0.35 : 0;
    return {
      day,
      value: Math.max(0, Math.round(base + wave + noise + weekendDip)),
    };
  });
}

/** Demo series for the last ~30 days — ATS recruitment context. */
export const APPLICATION_SERIES = buildSeries(30, 18, 10, 41);
export const INTERVIEW_SERIES = buildSeries(30, 8, 5, 77);

export const APPLICATION_CHART: AnalyticsChart = {
  id: "applications",
  titleKey: "applications",
  series: APPLICATION_SERIES,
  yMax: 40,
  metrics: [
    {
      key: "newApplications",
      display: { kind: "text", value: "486" },
      trend: { direction: "up", percent: 18, tone: "positive" },
    },
    {
      key: "activeApplications",
      display: { kind: "text", value: "1.2K" },
      trend: { direction: "up", percent: 12, tone: "positive" },
    },
    {
      key: "offerPending",
      display: { kind: "text", value: "34" },
      trend: { direction: "down", percent: 7, tone: "positive" },
    },
    {
      key: "avgTimeToHire",
      display: { kind: "days", count: 18 },
      trend: { direction: "down", percent: 9, tone: "positive" },
    },
  ],
};

export const INTERVIEW_CHART: AnalyticsChart = {
  id: "interviews",
  titleKey: "interviews",
  series: INTERVIEW_SERIES,
  yMax: 20,
  metrics: [
    {
      key: "upcomingInterviews",
      display: { kind: "text", value: "27" },
      trend: { direction: "up", percent: 14, tone: "neutral" },
    },
    {
      key: "completedInterviews",
      display: { kind: "text", value: "156" },
      trend: { direction: "up", percent: 22, tone: "positive" },
    },
    {
      key: "noShowRate",
      display: { kind: "percent", count: 6 },
      trend: { direction: "down", percent: 3, tone: "positive" },
    },
    {
      key: "avgInterviewDuration",
      display: { kind: "minutes", count: 42 },
      trend: { direction: "up", percent: 5, tone: "neutral" },
    },
  ],
};
