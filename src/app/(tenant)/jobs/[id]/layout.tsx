import { notFound } from "next/navigation";
import { PageContainer } from "@/components/common/page-container";
import { PageTransition } from "@/components/common/page-transition";
import {
  getJobById,
  JobDetailHeader,
  JobDetailLiveProvider,
  JobDetailTabs,
  JobInfoPanel,
} from "@/features/jobs";

export default async function JobDetailLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = await getJobById(id);

  if (!job) {
    notFound();
  }

  return (
    <PageContainer>
      <JobDetailLiveProvider key={job.id} job={job}>
        <JobDetailHeader />
        <div className="mt-5">
          <JobDetailTabs jobId={job.id} />
        </div>
        {/* Header + tabs + info panel persist; only the main pane transitions. */}
        <div className="grid gap-5 pt-5 lg:grid-cols-3">
          <div className="min-w-0 lg:col-span-2">
            <PageTransition keyBy="path">{children}</PageTransition>
          </div>
          <aside className="min-w-0">
            <div className="lg:sticky lg:top-20">
              <JobInfoPanel />
            </div>
          </aside>
        </div>
      </JobDetailLiveProvider>
    </PageContainer>
  );
}
