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
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold">Submissions</h2>
        <p className="text-sm text-muted-foreground">
          {submissions?.length || 0} total
        </p>
      </div>
      <SubmissionsTable submissions={submissions || []} />
    </div>
  );
}
