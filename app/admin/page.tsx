import { createSupabaseServer } from "@/lib/supabase-server";
import SubmissionsTable from "@/components/SubmissionsTable";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const supabase = await createSupabaseServer();

  const { data: submissions } = await supabase
    .from("submissions")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-bold">Submissions</h2>
        <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {submissions?.length || 0} total
        </span>
      </div>
      <SubmissionsTable submissions={submissions || []} />
    </div>
  );
}
