import { notFound } from "next/navigation";
import { getJobById, OnerilenAdaylarPanel } from "@/features/jobs";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = await getJobById(id);
  if (!job) notFound();
  return <OnerilenAdaylarPanel job={job} />;
}
