"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import type { SubmissionWithFiles, SubmissionStatus } from "@/types";
import { STATUS_LABELS, STATUS_COLORS } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import FileList from "@/components/FileList";
import { formatDate } from "@/lib/utils";
import { ArrowLeft, Download, Globe, User, FileText, Settings } from "lucide-react";
import Link from "next/link";

interface Props {
  submission: SubmissionWithFiles;
}

const STATUSES: SubmissionStatus[] = ["new", "reviewed", "in_progress", "completed"];

export default function SubmissionDetail({ submission }: Props) {
  const router = useRouter();
  const [status, setStatus] = useState<SubmissionStatus>(submission.status);
  const [saving, setSaving] = useState(false);

  async function updateStatus(newStatus: SubmissionStatus) {
    setSaving(true);
    const { error } = await supabase
      .from("submissions")
      .update({ status: newStatus, updated_at: new Date().toISOString() } as Record<string, unknown>)
      .eq("id", submission.id);

    if (!error) {
      setStatus(newStatus);
    }
    setSaving(false);
    router.refresh();
  }

  async function handleLogoDownload() {
    if (!submission.logo_path) return;

    const { data } = await supabase.storage
      .from("logos")
      .createSignedUrl(submission.logo_path, 60);

    if (data?.signedUrl) {
      const link = document.createElement("a");
      link.href = data.signedUrl;
      link.download = submission.logo_filename || "logo";
      link.target = "_blank";
      link.click();
    }
  }

  return (
    <div className="space-y-4 pb-8">
      <Link
        href="/admin"
        className="inline-flex min-h-[44px] items-center text-sm font-medium text-muted-foreground active:text-foreground"
      >
        <ArrowLeft className="mr-1.5 h-4 w-4" />
        Back
      </Link>

      <div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <h2 className="text-xl font-bold">{submission.website_name}</h2>
          <Badge className={STATUS_COLORS[status]}>{STATUS_LABELS[status]}</Badge>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {formatDate(submission.created_at)}
        </p>
      </div>

      {/* Status */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Settings className="h-3.5 w-3.5 text-primary" />
            <CardTitle>Status</CardTitle>
          </div>
        </CardHeader>
        <div className="grid grid-cols-2 gap-2">
          {STATUSES.map((s) => (
            <Button
              key={s}
              variant={status === s ? "primary" : "outline"}
              size="sm"
              disabled={saving}
              onClick={() => updateStatus(s)}
              className="w-full text-xs"
            >
              {STATUS_LABELS[s]}
            </Button>
          ))}
        </div>
      </Card>

      {/* Contact */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <User className="h-3.5 w-3.5 text-primary" />
            <CardTitle>Contact</CardTitle>
          </div>
        </CardHeader>
        <dl className="space-y-3.5 text-[15px]">
          <div>
            <dt className="text-xs font-semibold tracking-wide uppercase text-muted-foreground">Name</dt>
            <dd className="mt-0.5">{submission.contact_name}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-wide uppercase text-muted-foreground">Email</dt>
            <dd className="mt-0.5">
              <a href={`mailto:${submission.contact_email}`} className="text-primary active:underline">
                {submission.contact_email}
              </a>
            </dd>
          </div>
          {submission.contact_phone && (
            <div>
              <dt className="text-xs font-semibold tracking-wide uppercase text-muted-foreground">Phone</dt>
              <dd className="mt-0.5">
                <a href={`tel:${submission.contact_phone}`} className="text-primary active:underline">
                  {submission.contact_phone}
                </a>
              </dd>
            </div>
          )}
          <div>
            <dt className="text-xs font-semibold tracking-wide uppercase text-muted-foreground">Admin Email</dt>
            <dd className="mt-0.5">{submission.admin_email}</dd>
          </div>
        </dl>
      </Card>

      {/* Website Details */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Globe className="h-3.5 w-3.5 text-primary" />
            <CardTitle>Website Details</CardTitle>
          </div>
        </CardHeader>
        <dl className="space-y-3.5 text-[15px]">
          <div>
            <dt className="text-xs font-semibold tracking-wide uppercase text-muted-foreground">Desired Domain</dt>
            <dd className="mt-0.5">{submission.desired_domain}</dd>
          </div>
        </dl>
        {submission.notes && (
          <div className="mt-4">
            <dt className="text-xs font-semibold tracking-wide uppercase text-muted-foreground">Notes</dt>
            <dd className="mt-1 whitespace-pre-wrap text-[15px] text-foreground/80">{submission.notes}</dd>
          </div>
        )}
      </Card>

      {/* Logo */}
      {submission.logo_path && (
        <Card>
          <CardHeader>
            <CardTitle>Logo</CardTitle>
          </CardHeader>
          <button
            onClick={handleLogoDownload}
            className="flex w-full items-center justify-between rounded-lg border border-border bg-muted p-3.5 active:bg-card-hover"
          >
            <span className="truncate text-sm font-medium">{submission.logo_filename}</span>
            <Download className="ml-3 h-4 w-4 shrink-0 text-primary" />
          </button>
        </Card>
      )}

      {/* Files */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <FileText className="h-3.5 w-3.5 text-primary" />
            <CardTitle>Files ({submission.submission_files.length})</CardTitle>
          </div>
        </CardHeader>
        <FileList files={submission.submission_files} />
      </Card>
    </div>
  );
}
