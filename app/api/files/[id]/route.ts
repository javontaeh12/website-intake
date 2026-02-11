import { createSupabaseServer } from "@/lib/supabase-server";
import { NextResponse } from "next/server";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const supabase = await createSupabaseServer();

  // Verify user is authenticated
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Get the file record
  const { data: file } = await supabase
    .from("submission_files")
    .select("*")
    .eq("id", id)
    .single();

  if (!file) {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }

  // Generate signed download URL (valid for 60 seconds)
  const { data } = await supabase.storage
    .from("uploads")
    .createSignedUrl(file.file_path, 60);

  if (!data?.signedUrl) {
    return NextResponse.json(
      { error: "Failed to generate download URL" },
      { status: 500 }
    );
  }

  return NextResponse.json({ url: data.signedUrl });
}
