"use client";

import { cn } from "@/lib/utils";
import { Upload, X } from "lucide-react";
import { useRef } from "react";

interface FileUploadProps {
  label: string;
  accept?: string;
  multiple?: boolean;
  files: File[];
  onChange: (files: File[]) => void;
  error?: string;
  hint?: string;
}

export function FileUpload({
  label,
  accept,
  multiple = false,
  files,
  onChange,
  error,
  hint,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(e.target.files || []);
    if (multiple) {
      onChange([...files, ...selected]);
    } else {
      onChange(selected.slice(0, 1));
    }
    e.target.value = "";
  }

  function removeFile(index: number) {
    onChange(files.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-2">
      <label className="block text-base font-medium text-foreground">{label}</label>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className={cn(
          "w-full rounded-2xl border-2 border-dashed border-border p-8 text-center transition-colors active:bg-primary/10",
          error && "border-destructive"
        )}
      >
        <Upload className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />
        <p className="text-base font-medium text-muted-foreground">
          Tap to {multiple ? "select files" : "select a file"}
        </p>
        {hint && <p className="mt-1.5 text-sm text-muted-foreground">{hint}</p>}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleChange}
        className="hidden"
      />
      {files.length > 0 && (
        <ul className="mt-3 space-y-2">
          {files.map((file, i) => (
            <li
              key={`${file.name}-${i}`}
              className="flex items-center justify-between rounded-xl bg-muted px-4 py-3 text-sm"
            >
              <span className="truncate mr-3">{file.name}</span>
              <button
                type="button"
                onClick={() => removeFile(i)}
                className="shrink-0 rounded-full p-2 active:bg-border"
              >
                <X className="h-5 w-5" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
