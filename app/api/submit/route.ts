import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

function getSupabase() {
  // Use anon key on server — insert only, no .select() return
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      website_name,
      desired_domain,
      contact_name,
      contact_email,
      contact_phone,
      admin_email,
      notes,
      logo_path,
      logo_filename,
      files,
    } = body;

    // Basic server-side validation
    if (!website_name || !desired_domain || !contact_name || !contact_email || !admin_email) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const supabase = getSupabase();

    // Generate ID client-side so we can use it for file records
    // without needing SELECT permission after INSERT
    const submissionId = crypto.randomUUID();

    // Insert submission (no .select() — anon can't SELECT back)
    const { error: subError } = await supabase
      .from("submissions")
      .insert({
        id: submissionId,
        website_name,
        desired_domain,
        contact_name,
        contact_email,
        contact_phone,
        admin_email,
        notes,
        logo_path,
        logo_filename,
        status: "new",
      } as Record<string, unknown>);

    if (subError) {
      console.error("Submission insert error:", subError);
      return NextResponse.json(
        { error: "Failed to save submission" },
        { status: 500 }
      );
    }

    // Insert file records
    if (files && files.length > 0) {
      const fileRecords = files.map(
        (f: { file_path: string; file_name: string; file_size: number; file_type: string }) => ({
          submission_id: submissionId,
          file_path: f.file_path,
          file_name: f.file_name,
          file_size: f.file_size,
          file_type: f.file_type,
        })
      );

      const { error: filesError } = await supabase
        .from("submission_files")
        .insert(fileRecords as Record<string, unknown>[]);

      if (filesError) {
        console.error("Files insert error:", filesError);
      }
    }

    // Send admin notification email
    await sendNotificationEmail({
      website_name,
      desired_domain,
      contact_name,
      contact_email,
      admin_email,
      fileCount: files?.length || 0,
      hasLogo: !!logo_path,
    });

    return NextResponse.json({ success: true, id: submissionId });
  } catch (err) {
    console.error("Submit error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

async function sendNotificationEmail(data: {
  website_name: string;
  desired_domain: string;
  contact_name: string;
  contact_email: string;
  admin_email: string;
  fileCount: number;
  hasLogo: boolean;
}) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, ADMIN_EMAIL } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !ADMIN_EMAIL) {
    console.warn("Email not configured — skipping notification");
    return;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT) || 587,
      secure: false,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    await transporter.sendMail({
      from: `"Website Intake" <${SMTP_USER}>`,
      to: ADMIN_EMAIL,
      subject: `New Website Intake: ${data.website_name}`,
      html: `
        <h2>New Website Intake Submission</h2>
        <table style="border-collapse:collapse;">
          <tr><td style="padding:4px 12px 4px 0;font-weight:bold;">Website Name</td><td>${data.website_name}</td></tr>
          <tr><td style="padding:4px 12px 4px 0;font-weight:bold;">Desired Domain</td><td>${data.desired_domain}</td></tr>
          <tr><td style="padding:4px 12px 4px 0;font-weight:bold;">Contact</td><td>${data.contact_name} (${data.contact_email})</td></tr>
          <tr><td style="padding:4px 12px 4px 0;font-weight:bold;">Admin Email</td><td>${data.admin_email}</td></tr>
          <tr><td style="padding:4px 12px 4px 0;font-weight:bold;">Logo</td><td>${data.hasLogo ? "Yes" : "No"}</td></tr>
          <tr><td style="padding:4px 12px 4px 0;font-weight:bold;">Files</td><td>${data.fileCount} file(s)</td></tr>
        </table>
        <p style="margin-top:16px;">View in the admin portal to download files and manage this submission.</p>
      `,
    });
  } catch (err) {
    console.error("Email send error:", err);
  }
}
