"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { isValidEmail, isValidPhone, validateLogo, validateFile } from "@/lib/validations";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { FileUpload } from "@/components/ui/FileUpload";
import { Loader2, Globe, User, Paperclip } from "lucide-react";

export default function IntakeForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [websiteName, setWebsiteName] = useState("");
  const [desiredDomain, setDesiredDomain] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [logoFiles, setLogoFiles] = useState<File[]>([]);
  const [uploadFiles, setUploadFiles] = useState<File[]>([]);

  function validate(): boolean {
    const newErrors: Record<string, string> = {};

    if (!websiteName.trim()) newErrors.websiteName = "Website name is required";
    if (!desiredDomain.trim()) newErrors.desiredDomain = "Desired domain is required";
    if (!contactName.trim()) newErrors.contactName = "Your name is required";
    if (!contactEmail.trim()) {
      newErrors.contactEmail = "Email is required";
    } else if (!isValidEmail(contactEmail)) {
      newErrors.contactEmail = "Enter a valid email";
    }
    if (contactPhone && !isValidPhone(contactPhone)) {
      newErrors.contactPhone = "Enter a valid phone number";
    }
    if (!adminEmail.trim()) {
      newErrors.adminEmail = "Admin email is required";
    } else if (!isValidEmail(adminEmail)) {
      newErrors.adminEmail = "Enter a valid email";
    }

    if (logoFiles.length > 0) {
      const logoError = validateLogo(logoFiles[0]);
      if (logoError) newErrors.logo = logoError;
    }

    for (const file of uploadFiles) {
      const fileError = validateFile(file);
      if (fileError) {
        newErrors.files = fileError;
        break;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);

    try {
      let logoPath: string | null = null;
      let logoFilename: string | null = null;

      if (logoFiles.length > 0) {
        const logo = logoFiles[0];
        const ext = logo.name.split(".").pop();
        const path = `${crypto.randomUUID()}.${ext}`;

        const { error } = await supabase.storage
          .from("logos")
          .upload(path, logo);

        if (error) throw new Error(`Logo upload failed: ${error.message}`);
        logoPath = path;
        logoFilename = logo.name;
      }

      const uploadedFiles: Array<{
        file_path: string;
        file_name: string;
        file_size: number;
        file_type: string;
      }> = [];

      for (const file of uploadFiles) {
        const ext = file.name.split(".").pop();
        const path = `${crypto.randomUUID()}.${ext}`;

        const { error } = await supabase.storage
          .from("uploads")
          .upload(path, file);

        if (error) throw new Error(`File upload failed: ${error.message}`);

        uploadedFiles.push({
          file_path: path,
          file_name: file.name,
          file_size: file.size,
          file_type: file.type,
        });
      }

      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          website_name: websiteName.trim(),
          desired_domain: desiredDomain.trim(),
          contact_name: contactName.trim(),
          contact_email: contactEmail.trim(),
          contact_phone: contactPhone.trim() || null,
          admin_email: adminEmail.trim(),
          notes: notes.trim() || null,
          logo_path: logoPath,
          logo_filename: logoFilename,
          files: uploadedFiles,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Submission failed");
      }

      router.push("/success");
    } catch (err) {
      setErrors({
        form: err instanceof Error ? err.message : "Something went wrong. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      {errors.form && (
        <div className="rounded-lg bg-red-50 border border-red-100 p-3.5 text-sm text-destructive">
          {errors.form}
        </div>
      )}

      {/* Section: Website Info */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 pb-1 border-b border-border">
          <Globe className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold tracking-wide uppercase text-foreground/70">Website Details</h2>
        </div>

        <Input
          id="websiteName"
          label="Website Name *"
          placeholder="e.g. My Business Website"
          value={websiteName}
          onChange={(e) => setWebsiteName(e.target.value)}
          error={errors.websiteName}
          autoComplete="off"
        />

        <Input
          id="desiredDomain"
          label="Desired Domain *"
          placeholder="e.g. mybusiness.com"
          value={desiredDomain}
          onChange={(e) => setDesiredDomain(e.target.value)}
          error={errors.desiredDomain}
          autoComplete="off"
          autoCapitalize="none"
        />

        <Input
          id="adminEmail"
          label="Admin Email for Website *"
          type="email"
          placeholder="e.g. admin@mybusiness.com"
          value={adminEmail}
          onChange={(e) => setAdminEmail(e.target.value)}
          error={errors.adminEmail}
          inputMode="email"
        />
      </div>

      {/* Section: Contact Info */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 pb-1 border-b border-border">
          <User className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold tracking-wide uppercase text-foreground/70">Your Contact Info</h2>
        </div>

        <Input
          id="contactName"
          label="Full Name *"
          placeholder="John Doe"
          value={contactName}
          onChange={(e) => setContactName(e.target.value)}
          error={errors.contactName}
          autoComplete="name"
        />

        <Input
          id="contactEmail"
          label="Email Address *"
          type="email"
          placeholder="john@example.com"
          value={contactEmail}
          onChange={(e) => setContactEmail(e.target.value)}
          error={errors.contactEmail}
          autoComplete="email"
          inputMode="email"
        />

        <Input
          id="contactPhone"
          label="Phone Number"
          type="tel"
          placeholder="(555) 123-4567"
          value={contactPhone}
          onChange={(e) => setContactPhone(e.target.value)}
          error={errors.contactPhone}
          autoComplete="tel"
          inputMode="tel"
        />
      </div>

      {/* Section: Files & Notes */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 pb-1 border-b border-border">
          <Paperclip className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold tracking-wide uppercase text-foreground/70">Files & Notes</h2>
        </div>

        <Textarea
          id="notes"
          label="Additional Notes"
          placeholder="Color preferences, reference websites, specific features you need..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={4}
        />

        <FileUpload
          label="Logo"
          accept="image/*"
          files={logoFiles}
          onChange={setLogoFiles}
          error={errors.logo}
          hint="JPEG, PNG, GIF, WebP, or SVG (max 10MB)"
        />

        <FileUpload
          label="Additional Files"
          accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.txt,.csv"
          multiple
          files={uploadFiles}
          onChange={setUploadFiles}
          error={errors.files}
          hint="Images, PDF, Word, Excel, or text (max 25MB each)"
        />
      </div>

      <div className="pt-1">
        <Button
          type="submit"
          size="lg"
          disabled={submitting}
          className="w-full"
        >
          {submitting ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Submitting...
            </>
          ) : (
            "Submit Project Request"
          )}
        </Button>
      </div>
    </form>
  );
}
