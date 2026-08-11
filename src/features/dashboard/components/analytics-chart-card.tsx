"use client";

import { ArrowDown, ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { cn } from "@/lib/utils";
import type {
  AnalyticsChart,
  MetricDisplayValue,
  TrendTone,
} from "../types";

export interface AnalyticsChartCardProps {
  chart: AnalyticsChart;
  className?: string;
}

const TREND_TONE_CLASS: Record<TrendTone, string> = {
  positive: "text-success",
  negative: "text-warning",
  neutral: "text-muted-foreground",
};

function formatMetricValue(
  display: MetricDisplayValue,
  formats: {
    days: (count: number) => string;
    minutes: (count: number) => string;
    percent: (count: number) => string;
  },
): string {
  switch (display.kind) {
    case "text":
      return display.value;
    case "days":
      return formats.days(display.count);
    case "minutes":
      return formats.minutes(display.count);
    case "percent":
      return formats.percent(display.count);
  }
}

export function AnalyticsChartCard({
  chart,
  className,
}: AnalyticsChartCardProps) {
  const t = useTranslations("dashboard");

  const chartConfig = {
    value: {
      label: t(`charts.${chart.id}.series`),
      color: "var(--chart-1)",
    },
  } satisfies ChartConfig;

  const seriesLabel = t(`charts.${chart.id}.series`);
  const formatDisplay = (display: MetricDisplayValue) =>
    formatMetricValue(display, {
      days: (count) => t("formats.days", { count }),
      minutes: (count) => t("formats.minutes", { count }),
      percent: (count) => t("formats.percent", { count }),
    });

  return (
    <Card className={cn("gap-0 py-0 shadow-sm ring-foreground/5", className)}>
      <CardHeader className="px-5 pt-5 pb-2">
        <CardTitle className="text-base font-semibold tracking-tight">
          {t(`charts.${chart.id}.title`)}
        </CardTitle>
      </CardHeader>

      <CardContent className="px-2 pt-0 pb-2 sm:px-4">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[220px] w-full"
          aria-label={t(`charts.${chart.id}.ariaLabel`)}
        >
          <BarChart
            accessibilityLayer
            data={chart.series}
            margin={{ top: 8, right: 8, left: -8, bottom: 0 }}
          >
            <CartesianGrid
              vertical={false}
              strokeDasharray="3 3"
              className="stroke-border/60"
            />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              interval={4}
              tick={{ fontSize: 11 }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={4}
              width={36}
              domain={[0, chart.yMax]}
              tickCount={5}
              tick={{ fontSize: 11 }}
            />
            <ChartTooltip
              cursor={{ fill: "var(--muted)", opacity: 0.45 }}
              content={
                <ChartTooltipContent
                  labelFormatter={(_, payload) => {
                    const day = payload?.[0]?.payload?.day;
                    return typeof day === "number"
                      ? t("charts.dayLabel", { day })
                      : "";
                  }}
                  formatter={(value) => (
                    <div className="flex w-full items-center justify-between gap-4">
                      <span className="text-muted-foreground">
                        {seriesLabel}
                      </span>
                      <span className="text-foreground font-mono font-medium tabular-nums">
                        {typeof value === "number"
                          ? value.toLocaleString()
                          : String(value)}
                      </span>
                    </div>
                  )}
                />
              }
            />
            <Bar
              dataKey="value"
              fill="var(--color-value)"
              radius={[4, 4, 0, 0]}
              maxBarSize={14}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>

      <CardFooter className="border-border/60 grid grid-cols-2 gap-0 border-t p-0 sm:grid-cols-4">
        {chart.metrics.map((metric, index) => {
          const TrendIcon =
            metric.trend.direction === "up" ? ArrowUp : ArrowDown;
          const trendLabel = t("trend", {
            direction: t(`trendDirection.${metric.trend.direction}`),
            percent: metric.trend.percent,
          });

          return (
            <div
              key={metric.key}
              className={cn(
                "flex flex-col gap-1 px-4 py-4",
                index % 2 === 1 && "border-border/60 border-l",
                index > 0 && "sm:border-border/60 sm:border-l",
                index >= 2 && "border-border/60 border-t sm:border-t-0",
              )}
            >
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-foreground text-xl font-semibold tracking-tight tabular-nums">
                  {formatDisplay(metric.display)}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-0.5 text-xs font-medium",
                    TREND_TONE_CLASS[metric.trend.tone],
                  )}
                >
                  <TrendIcon className="size-3" aria-hidden="true" />
                  <span className="sr-only">{trendLabel}</span>
                  <span aria-hidden="true">
                    {metric.trend.direction === "up" ? "" : "-"}
                    {metric.trend.percent}%
                  </span>
                </span>
              </div>
              <span className="text-muted-foreground text-xs">
                {t(`metrics.${metric.key}`)}
              </span>
            </div>
          );
        })}
      </CardFooter>
    </Card>
  );
}
