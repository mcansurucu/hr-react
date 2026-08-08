import { notFound } from "next/navigation";
import { PageContainer } from "@/components/common/page-container";
import { PageTransition } from "@/components/common/page-transition";
import { getJobById, JobDetailHeader, JobDetailTabs } from "@/features/jobs";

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
      <JobDetailHeader job={job} />
      <div className="mt-6">
        <JobDetailTabs jobId={job.id} />
      </div>
      {/* Header + tabs persist; only the panel transitions on tab change. */}
      <PageTransition keyBy="path">
        <div className="pt-6">{children}</div>
      </PageTransition>
    </PageContainer>
  );
}
