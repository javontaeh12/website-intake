import IntakeForm from "@/components/IntakeForm";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-muted">
      <div className="px-4 pb-10 pt-8">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold">Website Intake Form</h1>
          <p className="mt-2 text-base text-muted-foreground">
            Tell us about your new website
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
          <IntakeForm />
        </div>
      </div>
    </main>
  );
}
