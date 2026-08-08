import { notFound } from "next/navigation";
import { DetaylarPanel, getJobById } from "@/features/jobs";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = await getJobById(id);
  if (!job) notFound();
  return <DetaylarPanel job={job} />;
}
