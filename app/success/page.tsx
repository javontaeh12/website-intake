import { CheckCircle } from "lucide-react";
import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted px-6">
      <div className="w-full rounded-2xl border border-border bg-white p-8 text-center shadow-sm">
        <CheckCircle className="mx-auto mb-5 h-20 w-20 text-success" />
        <h1 className="text-2xl font-bold">Submission Received!</h1>
        <p className="mt-3 text-base text-muted-foreground">
          Thank you! We&apos;ll review your request and get back to you shortly.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-xl bg-primary px-6 py-3.5 text-base font-semibold text-white active:bg-primary-hover"
        >
          Submit another request
        </Link>
      </div>
    </main>
  );
}
