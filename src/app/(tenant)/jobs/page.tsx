import { getJobs, JobsScreen } from "@/features/jobs";

export default async function IlanlarPage() {
  const jobs = await getJobs();
  return <JobsScreen jobs={jobs} />;
}
