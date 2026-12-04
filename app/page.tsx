import IntakeForm from "@/components/IntakeForm";
import { Globe } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-muted">
      {/* Hero Header */}
      <div className="bg-secondary text-white px-5 pb-10 pt-12">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/20">
            <Globe className="h-5 w-5 text-primary" />
          </div>
          <span className="text-sm font-semibold tracking-widest uppercase text-primary">
            Web Design
          </span>
        </div>
        <h1 className="text-[26px] font-bold leading-tight tracking-tight">
          Project Intake Form
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-white/60">
          Tell us about your vision and we&apos;ll bring it to life. Fill out the details below to get started.
        </p>
      </div>

      {/* Form Area */}
      <div className="px-4 -mt-4 pb-10">
        <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
          <IntakeForm />
        </div>
      </div>
    </main>
  );
}
