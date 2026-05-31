



import Link from "next/link";

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ padding: "20px" }}>
      {/* Header */}
      <h2 style={{ marginBottom: "15px" }}>
        Team Members Dashboard
      </h2>

      {/* Navbar */}
      <nav
        style={{
          display: "flex",
          gap: "15px",
          padding: "10px",
          border: "1px solid #ddd",
          borderRadius: "8px",
          marginBottom: "20px",
        }}
      >
        <Link href="/dashboard/team-members">
          View Team Members
        </Link>

        <Link href="/dashboard/team-members/addNewMembers">
          Add Member
        </Link>

        <Link href="/dashboard/team-members/member-details">
          Role & Email
        </Link>
      </nav>

      {/* Page Content */}
      <div
        style={{
          padding: "20px",
          border: "1px solid #eee",
          borderRadius: "8px",
          minHeight: "200px",
        }}
      >
        {children}
      </div>
    </div>
  );
}