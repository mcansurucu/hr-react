import { Card, CardContent } from "@/components/ui/card";
import type { JobDetail } from "../../types";
import { JobHistoryTimeline } from "../job-history-timeline";

/** Geçmiş tab (wiki 6.3): immutable audit timeline of everything on the post. */
export function GecmisPanel({ job }: { job: JobDetail }) {
  return (
    <Card className="max-w-3xl">
      <CardContent className="py-5">
        <JobHistoryTimeline entries={job.history} />
      </CardContent>
    </Card>
  );
}
