import AdminHeader from "@/components/AdminHeader";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-muted">
      <AdminHeader />
      <main className="px-4 py-5">{children}</main>
    </div>
  );
}
