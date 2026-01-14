import React from "react";
import Sidebar from "../../components/Sidebar";
import "../../App.css";

function AdminDashboard() {
  return (
    <div className="mgmt-container">
      <Sidebar role="ADMIN" />
      
      <div className="mgmt-main-content">
        {/* Header */}
        <header className="mgmt-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <h2 style={{ fontSize: "32px", fontWeight: "800", color: "var(--secondary)", margin: 0 }}>System Administration</h2>
            <p style={{ color: "var(--text-muted)", marginTop: "4px" }}>Manage system users, permissions, and global configurations.</p>
          </div>
          <div style={{ fontSize: "14px", color: "var(--text-muted)", paddingBottom: "5px" }}>
            Status: <span style={{ color: "#10b981", fontWeight: "700" }}>● Operational</span>
          </div>
        </header>

        {/* Admin Stats Grid */}
        <div className="stat-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
          <AdminStatCard title="Total Users" value="128" subtitle="12 active now" />
          <AdminStatCard title="Active Projects" value="42" subtitle="+3 this month" />
          <AdminStatCard title="Storage Used" value="64%" subtitle="2.4 GB of 5 GB" />
          <AdminStatCard title="Security Alerts" value="0" subtitle="No critical errors" isSuccess />
        </div>

        {/* Management Sections */}
        <div className="admin-panel-grid">
          
          {/* Recent User Activity Table */}
          <div className="admin-card">
            <h3 className="mgmt-card-title">Recent Registrations</h3>
            <table className="admin-table" style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ textAlign: "left" }}>User</th>
                  <th style={{ textAlign: "left" }}>Role</th>
                  <th style={{ textAlign: "left" }}>Activity</th>
                </tr>
              </thead>
              <tbody>
                <UserRow name="Sarah Connor" role="TEAM_LEAD" date="2 hours ago" />
                <UserRow name="Kyle Reese" role="TEAM_MEMBER" date="5 hours ago" />
                <UserRow name="Marcus Wright" role="TEAM_MEMBER" date="Yesterday" />
                <UserRow name="John Connor" role="ADMIN" date="2 days ago" />
              </tbody>
            </table>
          </div>

          {/* Administrative Actions */}
          <div className="admin-card">
            <h3 className="mgmt-card-title">Quick Actions</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <ActionButton label="Invite New User" icon="✉️" />
              <ActionButton label="System Settings" icon="⚙️" />
              <ActionButton label="Usage Report" icon="📊" />
              <ActionButton label="Security Audit" icon="🛡️" isWarning />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

// --- SUB-COMPONENTS ---

const AdminStatCard = ({ title, value, subtitle, isSuccess }) => (
  <div className="stat-card">
    <div className="stat-label">{title}</div>
    <div className="stat-value">{value}</div>
    <div style={{ fontSize: "13px", color: isSuccess ? "#10b981" : "var(--text-muted)", fontWeight: "500" }}>{subtitle}</div>
  </div>
);

const UserRow = ({ name, role, date }) => (
  <tr>
    <td style={{ fontWeight: "600", color: "var(--secondary)" }}>{name}</td>
    <td>
      <span className="mgmt-badge" style={{ fontSize: '10px', background: '#f1f5f9', color: '#475569' }}>
        {role}
      </span>
    </td>
    <td style={{ color: "var(--text-muted)" }}>{date}</td>
  </tr>
);

const ActionButton = ({ label, icon, isWarning }) => (
  <button className="btn-action-admin">
    <span style={{ fontSize: "18px" }}>{icon}</span>
    <span style={{ 
      fontSize: "14px", 
      fontWeight: "700", 
      color: isWarning ? "#f59e0b" : "var(--primary)" 
    }}>
      {label}
    </span>
  </button>
);

export default AdminDashboard;