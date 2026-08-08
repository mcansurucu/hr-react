import { redirect } from "next/navigation";
import { DEFAULT_JOB_DETAIL_TAB } from "@/features/jobs";

export default async function IlanDetayPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  redirect(`/jobs/${id}/${DEFAULT_JOB_DETAIL_TAB}`);
}
