import { JobDescriptionEditor } from "../job-description-editor";
import { JobInfoPanel } from "../job-info-panel";
import type { JobDetail } from "../../types";

/** İlan Detayları tab (wiki 6.1.1): rich description editor + metadata sidebar. */
export function DetaylarPanel({ job }: { job: JobDetail }) {
  return (
    <div className="grid items-start gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <JobDescriptionEditor initialDescription={job.description} />
      </div>
      <JobInfoPanel job={job} />
    </div>
  );
}
