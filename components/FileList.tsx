"use client";

import type { SubmissionFile } from "@/types";
import { formatFileSize } from "@/lib/utils";
import { Download, FileText } from "lucide-react";

interface Props {
  files: SubmissionFile[];
}

export default function FileList({ files }: Props) {
  if (files.length === 0) {
    return <p className="text-base text-muted-foreground">No files uploaded.</p>;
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
    <ul className="space-y-2">
      {files.map((file) => (
        <li key={file.id}>
          <button
            onClick={() => handleDownload(file.id, file.file_name)}
            className="flex w-full items-center justify-between rounded-xl border border-border bg-muted p-4 active:bg-border"
          >
            <div className="flex items-center gap-3 min-w-0">
              <FileText className="h-6 w-6 shrink-0 text-muted-foreground" />
              <div className="min-w-0 text-left">
                <p className="truncate text-base font-medium">{file.file_name}</p>
                <p className="text-sm text-muted-foreground">
                  {formatFileSize(file.file_size)}
                </p>
              </div>
            </div>
            <Download className="ml-3 h-5 w-5 shrink-0 text-primary" />
          </button>
        </li>
      ))}
    </ul>
  );
}
