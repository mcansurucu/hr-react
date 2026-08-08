import { notFound } from "next/navigation";
import { getJobById, MulakatAyarlariPanel } from "@/features/jobs";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = await getJobById(id);
  if (!job) notFound();
  return <MulakatAyarlariPanel job={job} />;
}
