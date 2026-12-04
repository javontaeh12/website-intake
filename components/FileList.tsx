"use client";

import type { SubmissionFile } from "@/types";
import { formatFileSize } from "@/lib/utils";
import { Download, FileText } from "lucide-react";

interface Props {
  files: SubmissionFile[];
}

export default function FileList({ files }: Props) {
  if (files.length === 0) {
    return <p className="text-sm text-muted-foreground">No files uploaded.</p>;
  }

  async function handleDownload(fileId: string, fileName: string) {
    const res = await fetch(`/api/files/${fileId}`);
    const data = await res.json();

    if (data.url) {
      const link = document.createElement("a");
      link.href = data.url;
      link.download = fileName;
      link.target = "_blank";
      link.click();
    }
  }

  return (
    <ul className="space-y-1.5">
      {files.map((file) => (
        <li key={file.id}>
          <button
            onClick={() => handleDownload(file.id, file.file_name)}
            className="flex w-full items-center justify-between rounded-lg border border-border bg-muted p-3.5 active:bg-card-hover"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <FileText className="h-4 w-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0 text-left">
                <p className="truncate text-sm font-medium">{file.file_name}</p>
                <p className="text-xs text-muted-foreground">
                  {formatFileSize(file.file_size)}
                </p>
              </div>
            </div>
            <Download className="ml-3 h-4 w-4 shrink-0 text-primary" />
          </button>
        </li>
      ))}
    </ul>
  );
}
