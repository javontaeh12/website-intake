export interface Submission {
  id: string;
  website_name: string;
  desired_domain: string;
  contact_name: string;
  contact_email: string;
  contact_phone: string | null;
  admin_email: string;
  notes: string | null;
  logo_path: string | null;
  logo_filename: string | null;
  status: "new" | "reviewed" | "in_progress" | "completed";
  created_at: string;
  updated_at: string;
}

export interface SubmissionFile {
  id: string;
  submission_id: string;
  file_path: string;
  file_name: string;
  file_size: number;
  file_type: string;
  created_at: string;
}

export interface SubmissionWithFiles extends Submission {
  submission_files: SubmissionFile[];
}

export interface SubmitFormData {
  website_name: string;
  desired_domain: string;
  contact_name: string;
  contact_email: string;
  contact_phone: string;
  admin_email: string;
  notes: string;
}

export type SubmissionStatus = Submission["status"];

export const STATUS_LABELS: Record<SubmissionStatus, string> = {
  new: "New",
  reviewed: "Reviewed",
  in_progress: "In Progress",
  completed: "Completed",
};

export const STATUS_COLORS: Record<SubmissionStatus, string> = {
  new: "bg-blue-50 text-blue-700 border border-blue-200",
  reviewed: "bg-amber-50 text-amber-700 border border-amber-200",
  in_progress: "bg-violet-50 text-violet-700 border border-violet-200",
  completed: "bg-emerald-50 text-emerald-700 border border-emerald-200",
};
