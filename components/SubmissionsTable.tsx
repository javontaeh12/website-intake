import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import type { Submission, SubmissionStatus } from "@/types";
import { STATUS_LABELS, STATUS_COLORS } from "@/types";
import { formatDate } from "@/lib/utils";
import { ChevronRight, Globe } from "lucide-react";

interface Props {
  submissions: Submission[];
}

export default function SubmissionsTable({ submissions }: Props) {
  if (submissions.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-white py-16 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
          <Globe className="h-6 w-6 text-muted-foreground" />
        </div>
        <p className="text-sm font-medium text-muted-foreground">No submissions yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      {submissions.map((sub) => (
        <Link key={sub.id} href={`/admin/submissions/${sub.id}`}>
          <div className="flex items-center justify-between rounded-xl border border-border bg-white p-4 transition-colors active:bg-card-hover">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="truncate text-[15px] font-semibold">{sub.website_name}</h3>
                <Badge className={STATUS_COLORS[sub.status as SubmissionStatus]}>
                  {STATUS_LABELS[sub.status as SubmissionStatus]}
                </Badge>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {sub.contact_name}
              </p>
              <p className="text-sm text-muted-foreground/70">
                {sub.desired_domain}
              </p>
              <p className="mt-1.5 text-xs text-muted-foreground/50">
                {formatDate(sub.created_at)}
              </p>
            </div>
            <ChevronRight className="ml-3 h-5 w-5 shrink-0 text-muted-foreground/40" />
          </div>
        </Link>
      ))}
    </div>
  );
}
