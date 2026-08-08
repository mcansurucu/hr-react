"use client";

import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { PageContainer } from "@/components/common/page-container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { JOB_STATUS_ORDER } from "../constants";
import type { Job, JobStatus } from "../types";
import { JobsTable } from "./jobs-table";

const lower = (value: string) => value.toLocaleLowerCase("tr");

export function JobsScreen({ jobs }: { jobs: Job[] }) {
  const t = useTranslations("jobs");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<JobStatus | "all">("all");

  const filtered = useMemo(() => {
    const q = lower(query.trim());
    return jobs.filter((job) => {
      const matchesQuery =
        q === "" ||
        lower(job.title).includes(q) ||
        lower(job.referenceNo).includes(q) ||
        lower(job.department).includes(q);
      const matchesStatus = status === "all" || job.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [jobs, query, status]);

  return (
    <PageContainer>
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-lg font-medium">{t("list.title")}</h1>
          <p className="text-muted-foreground text-sm">
            {t("list.openCount", { count: jobs.length })}
          </p>
        </div>
        <Button className="gap-1.5">
          <Plus className="size-4" aria-hidden="true" />
          {t("list.create")}
        </Button>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="relative min-w-56 flex-1 sm:max-w-xs">
          <Search
            className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2"
            aria-hidden="true"
          />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("list.search")}
            aria-label={t("list.search")}
            className="pl-8"
          />
        </div>

        <Select
          value={status}
          onValueChange={(value) => setStatus(value as JobStatus | "all")}
        >
          <SelectTrigger className="w-40">
            <SelectValue>
              {(value) =>
                String(value) === "all"
                  ? t("list.allStatuses")
                  : t(`status.${value as JobStatus}`)
              }
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("list.allStatuses")}</SelectItem>
            {JOB_STATUS_ORDER.map((value) => (
              <SelectItem key={value} value={value}>
                {t(`status.${value}`)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <JobsTable jobs={filtered} />
    </PageContainer>
  );
}
