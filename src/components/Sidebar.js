import React from "react";
import { Link, useLocation } from "react-router-dom";
import "../App.css";

function Sidebar({ role }) {
  const location = useLocation();

  // Define menu structure based on role
  const menuConfig = {
    ADMIN: [
      { name: "User Management", path: "/admin/users" },
      { name: "System Settings", path: "/admin/settings" },
      { name: "Help & Docs", path: "/help" },
    ],
    TEAM_LEAD: [
      { name: "Dashboard", path: "/teamlead/dashboard" },
      { name: "Project Management", path: "/teamlead/projects" },
      { name: "Documents", path: "/workspace/documents" },
      { name: "Reports", path: "/teamlead/reports" },
      { name: "Help & Docs", path: "/help" },
    ],
    TEAM_MEMBER: [
      { name: "Requirements", path: "/teammember/requirements" },
      { name: "UML Editor", path: "/teammember/uml" },
      { name: "Test Cases", path: "/teammember/testcases" },
      { name: "Traceability Matrix", path: "/teammember/traceability" },
      { name: "Documents", path: "/workspace/documents" },
      { name: "Help & Docs", path: "/help" },
    ],
  };

  const menuItems = menuConfig[role] || [];

  return (
    <div className="sidebar-container">
      {/* Brand Logo Section */}
      <div className="sidebar-logo-section">
        <h3 style={{ margin: 0, fontSize: "20px", fontWeight: "800", letterSpacing: "1px", color: "var(--primary)" }}>
          N<span style={{ color: "white" }}>OVA</span>
        </h3>
        <p style={{ margin: "4px 0 0 0", fontSize: "11px", color: "var(--text-muted)", textTransform: "uppercase" }}>
          {role?.replace("_", " ")} Workspace
        </p>
      </div>

      {/* Navigation Links */}
      <nav className="sidebar-nav">
        <ul className="sidebar-menu-list">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className={`sidebar-link ${isActive ? "sidebar-link-active" : "sidebar-link-inactive"}`}
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom User Section */}
      <div className="sidebar-user-footer">
        <div className="user-avatar">
          {role?.charAt(0)}
        </div>
        <div style={{ overflow: "hidden" }}>
          <p style={{ margin: 0, fontSize: "13px", fontWeight: "600", whiteSpace: "nowrap" }}>John Doe</p>
          <Link to="/login" style={{ margin: 0, fontSize: "11px", color: "var(--text-muted)", textDecoration: 'none' }}>
            Logout
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;