import React, { useState } from "react";
import Sidebar from "../../components/Sidebar";
import "../../App.css";

function UserManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [users, setUsers] = useState([
    { id: 1, name: "Sarah Connor", email: "sarah@sky.net", role: "TEAM_LEAD", status: "Active" },
    { id: 2, name: "Kyle Reese", email: "kyle@sky.net", role: "TEAM_MEMBER", status: "Active" },
    { id: 3, name: "John Connor", email: "john@sky.net", role: "ADMIN", status: "Active" },
    { id: 4, name: "Marcus Wright", email: "marcus@sky.net", role: "TEAM_MEMBER", status: "Inactive" },
  ]);

  const handleDelete = (id) => {
    if(window.confirm("Are you sure you want to remove this user?")) {
      setUsers(users.filter(user => user.id !== id));
    }
  };

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="mgmt-container">
      <Sidebar role="ADMIN" />

      <div className="mgmt-main-content">
        <header className="mgmt-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: "28px", fontWeight: "800", color: "var(--secondary)" }}>User Management</h2>
            <p style={{ color: "var(--text-muted)" }}>Manage platform access and user permissions.</p>
          </div>
          <button className="btn-auth-submit" style={{ width: 'auto', padding: '10px 20px' }}>
            + Add New User
          </button>
        </header>

        {/* Filters and Search */}
        <div style={{ marginBottom: '24px', display: 'flex', gap: '15px' }}>
          <input 
            type="text" 
            placeholder="Search by name or email..." 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Users Table */}
        <div className="user-table-container">
          <table className="mgmt-table">
            <thead>
              <tr>
                <th>User Info</th>
                <th>Role</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div style={{ fontWeight: "700", color: "var(--secondary)" }}>{user.name}</div>
                    <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>{user.email}</div>
                  </td>
                  <td>
                    <RoleBadge role={user.role} />
                  </td>
                  <td>
                    <span style={{ 
                      fontSize: '13px', 
                      color: user.status === "Active" ? "#10b981" : "#94a3b8",
                      fontWeight: '600'
                    }}>
                      ● {user.status}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="btn-delete-action" style={{ border: 'none', color: 'var(--primary)', marginRight: '10px' }}>
                      Edit
                    </button>
                    <button onClick={() => handleDelete(user.id)} className="btn-delete-action">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredUsers.length === 0 && (
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
              No users found matching your search.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Helper Component for Role Badges
const RoleBadge = ({ role }) => {
  const getRoleClass = () => {
    if (role === "ADMIN") return "role-admin";
    if (role === "TEAM_LEAD") return "role-lead";
    return "role-member";
  };

  return (
    <span className={`role-tag ${getRoleClass()}`}>
      {role.replace("_", " ")}
    </span>
  );
};

export default UserManagement;