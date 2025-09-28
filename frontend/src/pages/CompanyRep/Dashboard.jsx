import React from "react";

export default function Dashboard() {
  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Inter, sans-serif", backgroundColor: "#f9fafb" }}>
      {/* Sidebar */}
      <aside style={{ width: "250px", backgroundColor: "#fff", borderRight: "1px solid #e5e7eb", padding: "20px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <h1 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "4px" }}>Career Connect</h1>
          <p style={{ fontSize: "14px", color: "#6b7280", marginBottom: "20px" }}>Company Representative</p>

          <nav style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <a style={{ display: "flex", alignItems: "center", gap: "8px", padding: "10px", borderRadius: "8px", backgroundColor: "#e0f2fe", color: "#0c63e7", fontWeight: "500" }} href="#">
              <span>📊</span> Dashboard
            </a>
            <a style={{ display: "flex", alignItems: "center", gap: "8px", padding: "10px", borderRadius: "8px", color: "#374151" }} href="#">
              <span>💼</span> Job Listings
            </a>
            <a style={{ display: "flex", alignItems: "center", gap: "8px", padding: "10px", borderRadius: "8px", color: "#374151" }} href="#">
              <span>📄</span> Applications
            </a>
            <a style={{ display: "flex", alignItems: "center", gap: "8px", padding: "10px", borderRadius: "8px", color: "#374151" }} href="#">
              <span>✉️</span> Messages
            </a>
            <a style={{ display: "flex", alignItems: "center", gap: "8px", padding: "10px", borderRadius: "8px", color: "#374151" }} href="#">
              <span>📈</span> Reports
            </a>
          </nav>
        </div>

        <a style={{ display: "flex", alignItems: "center", gap: "8px", padding: "10px", borderRadius: "8px", color: "#374151" }} href="#">
          <span>🚪</span> Logout
        </a>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: "32px" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
          <h1 style={{ fontSize: "28px", fontWeight: "700", color: "#111827" }}>Dashboard</h1>
          <div style={{ display: "flex", gap: "12px" }}>
            <button style={{ padding: "10px 20px", borderRadius: "8px", fontWeight: "600", backgroundColor: "#0c63e7", color: "#fff" }}>
              Post a New Job
            </button>
            <button style={{ padding: "10px 20px", borderRadius: "8px", fontWeight: "600", backgroundColor: "#fff", border: "1px solid #d1d5db" }}>
              View All Applications
            </button>
          </div>
        </div>

        {/* Application Activity */}
        <div style={{ backgroundColor: "#fff", border: "1px solid #e5e7eb", borderRadius: "10px", padding: "20px", marginBottom: "24px" }}>
          <h2 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "16px" }}>Application Activity</h2>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#f9fafb", textAlign: "left", fontSize: "14px", fontWeight: "600", color: "#374151" }}>
                <th style={{ padding: "12px" }}>Job Title</th>
                <th style={{ padding: "12px" }}>Company</th>
                <th style={{ padding: "12px" }}>Date Applied</th>
                <th style={{ padding: "12px" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderTop: "1px solid #e5e7eb" }}>
                <td style={{ padding: "12px" }}>Senior Frontend Developer</td>
                <td style={{ padding: "12px" }}>Innovate Inc.</td>
                <td style={{ padding: "12px" }}>2 hours ago</td>
                <td style={{ padding: "12px" }}>
                  <span style={{ backgroundColor: "#fef9c3", color: "#854d0e", padding: "4px 10px", borderRadius: "9999px", fontSize: "12px", fontWeight: "600" }}>
                    Review
                  </span>
                </td>
              </tr>
              <tr style={{ borderTop: "1px solid #e5e7eb" }}>
                <td style={{ padding: "12px" }}>UX/UI Designer</td>
                <td style={{ padding: "12px" }}>Creative Solutions</td>
                <td style={{ padding: "12px" }}>Yesterday</td>
                <td style={{ padding: "12px" }}>
                  <span style={{ backgroundColor: "#dbeafe", color: "#1d4ed8", padding: "4px 10px", borderRadius: "9999px", fontSize: "12px", fontWeight: "600" }}>
                    Interviewing
                  </span>
                </td>
              </tr>
              <tr style={{ borderTop: "1px solid #e5e7eb" }}>
                <td style={{ padding: "12px" }}>Data Scientist</td>
                <td style={{ padding: "12px" }}>DataDriven Co.</td>
                <td style={{ padding: "12px" }}>5 days ago</td>
                <td style={{ padding: "12px" }}>
                  <span style={{ backgroundColor: "#f3f4f6", color: "#374151", padding: "4px 10px", borderRadius: "9999px", fontSize: "12px", fontWeight: "600" }}>
                    Pending
                  </span>
                </td>
              </tr>
              <tr style={{ borderTop: "1px solid #e5e7eb" }}>
                <td style={{ padding: "12px" }}>Product Manager</td>
                <td style={{ padding: "12px" }}>Productive Plc</td>
                <td style={{ padding: "12px" }}>March 14, 2024</td>
                <td style={{ padding: "12px" }}>
                  <span style={{ backgroundColor: "#fee2e2", color: "#b91c1c", padding: "4px 10px", borderRadius: "9999px", fontSize: "12px", fontWeight: "600" }}>
                    Rejected
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Stats & Urgent Actions */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "24px" }}>
          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div style={{ backgroundColor: "#fff", padding: "20px", borderRadius: "10px", border: "1px solid #e5e7eb", textAlign: "center" }}>
              <p style={{ fontSize: "14px", color: "#6b7280" }}>Total Job Posts</p>
              <p style={{ fontSize: "24px", fontWeight: "700" }}>25</p>
            </div>
            <div style={{ backgroundColor: "#fff", padding: "20px", borderRadius: "10px", border: "1px solid #e5e7eb", textAlign: "center" }}>
              <p style={{ fontSize: "14px", color: "#6b7280" }}>Active Listings</p>
              <p style={{ fontSize: "24px", fontWeight: "700", color: "#0c63e7" }}>12</p>
            </div>
            <div style={{ backgroundColor: "#fff", padding: "20px", borderRadius: "10px", border: "1px solid #e5e7eb", textAlign: "center" }}>
              <p style={{ fontSize: "14px", color: "#6b7280" }}>Total Applicants</p>
              <p style={{ fontSize: "24px", fontWeight: "700" }}>1,234</p>
            </div>
            <div style={{ backgroundColor: "#fff", padding: "20px", borderRadius: "10px", border: "1px solid #e5e7eb", textAlign: "center" }}>
              <p style={{ fontSize: "14px", color: "#6b7280" }}>Hires</p>
              <p style={{ fontSize: "24px", fontWeight: "700", color: "#16a34a" }}>15</p>
            </div>
          </div>

          {/* Urgent Actions */}
          <div style={{ backgroundColor: "#fff", padding: "20px", borderRadius: "10px", border: "1px solid #e5e7eb" }}>
            <h2 style={{ fontSize: "16px", fontWeight: "600", marginBottom: "12px" }}>Urgent Actions</h2>
            <ul style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <li style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px" }}>
                <span style={{ color: "#f59e0b" }}>⏳</span> Review 5 new applications
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px" }}>
                <span style={{ color: "#f59e0b" }}>📅</span> Schedule interview with C. Lee
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px" }}>
                <span style={{ color: "#f59e0b" }}>✉️</span> Reply to 3 messages
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
