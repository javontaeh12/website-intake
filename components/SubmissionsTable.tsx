import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import type { Submission, SubmissionStatus } from "@/types";
import { STATUS_LABELS, STATUS_COLORS } from "@/types";
import { formatDate } from "@/lib/utils";
import { ChevronRight } from "lucide-react";

interface Props {
  submissions: Submission[];
}

export default function SubmissionsTable({ submissions }: Props) {
  if (submissions.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-white py-16 text-center">
        <p className="text-base text-muted-foreground">No submissions yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {submissions.map((sub) => (
        <Link key={sub.id} href={`/admin/submissions/${sub.id}`}>
          <div className="flex items-center justify-between rounded-2xl border border-border bg-white p-4 shadow-sm active:bg-muted/50">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="truncate text-base font-semibold">{sub.website_name}</h3>
                <Badge className={STATUS_COLORS[sub.status as SubmissionStatus]}>
                  {STATUS_LABELS[sub.status as SubmissionStatus]}
                </Badge>
              </div>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {sub.contact_name}
              </p>
              <p className="text-sm text-muted-foreground">
                {sub.desired_domain}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {formatDate(sub.created_at)}
              </p>
            </div>
            <ChevronRight className="ml-3 h-6 w-6 shrink-0 text-muted-foreground" />
          </div>
        </Link>
      ))}
    </div>
  );
}
