import { JobExtrasEditor } from "../job-extras-editor";
import type { JobDetail } from "../../types";

/**
 * Ek Özellikler tab (wiki 6.1.2): hidden evaluation criteria. Never shown to
 * candidates — used only by CV scoring/matching.
 */
export function EkOzelliklerPanel({ job }: { job: JobDetail }) {
  return <JobExtrasEditor initialCriteria={job.hiddenCriteria} />;
}
