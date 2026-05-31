import Link from "next/link";

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex gap-8">
          <Link
            href="/dashboard"
            className="font-medium hover:text-blue-600"
          >
            Dashboard
          </Link>

          <Link
            href="/dashboard/task-management"
            className="font-medium hover:text-blue-600"
          >
            Task Management
          </Link>

          <Link
            href="/dashboard/team-members"
            className="font-medium hover:text-blue-600"
          >
            Team Members
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6">
        {children}
      </main>
    </div>
  );
}