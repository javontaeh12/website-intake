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
  new: "bg-blue-100 text-blue-800",
  reviewed: "bg-yellow-100 text-yellow-800",
  in_progress: "bg-purple-100 text-purple-800",
  completed: "bg-green-100 text-green-800",
};
