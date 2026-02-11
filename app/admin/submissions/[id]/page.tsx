import { createSupabaseServer } from "@/lib/supabase-server";
import SubmissionDetail from "@/components/SubmissionDetail";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function SubmissionPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createSupabaseServer();

  const { data: submission } = await supabase
    .from("submissions")
    .select("*, submission_files(*)")
    .eq("id", id)
    .single();

  if (!submission) {
    notFound();
  }

  return <SubmissionDetail submission={submission} />;
}
