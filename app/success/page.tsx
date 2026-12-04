import { CheckCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-secondary">
      <div className="flex min-h-screen flex-col items-center justify-center px-6">
        <div className="w-full max-w-sm text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
            <CheckCircle className="h-8 w-8 text-success" />
          </div>
          <h1 className="text-2xl font-bold text-white">
            Submission Received
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-white/50">
            Thank you for your project details. We&apos;ll review everything and reach out to you shortly.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-[15px] font-semibold text-secondary transition-all active:bg-primary-hover active:scale-[0.98]"
          >
            <ArrowLeft className="h-4 w-4" />
            Submit Another
          </Link>
        </div>
      </div>
    </main>
  );
}
