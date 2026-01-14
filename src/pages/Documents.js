import React, { useState } from "react";
import Sidebar from "../components/Sidebar"; 
import "../App.css";

function Documents() {
  const userRole = localStorage.getItem("userRole") || "TEAM_MEMBER";

  // Using simple constants to avoid "unused-vars" warnings
  const [docs] = useState([
    { id: 1, name: "System_Requirements_Spec.pdf", version: "v2.0", size: "2.4 MB", author: "Sarah Connor", date: "2024-05-10" },
    { id: 2, name: "Database_Schema_Final.png", version: "v1.4", size: "1.1 MB", author: "Kyle Reese", date: "2024-05-12" },
  ]);

  const [history] = useState([
    { id: 1, file: "System_Requirements_Spec.pdf", version: "v2.0", action: "Updated by Sarah", time: "2 hours ago" },
    { id: 2, file: "System_Requirements_Spec.pdf", version: "v1.9", action: "Updated by John", time: "Yesterday" },
    { id: 3, file: "System_Requirements_Spec.pdf", version: "v1.8", action: "Initial Upload", time: "3 days ago" },
  ]);

  return (
    <div className="mgmt-container">
      <Sidebar role={userRole} />

      <div className="mgmt-main-content">
        <header className="mgmt-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: "28px", fontWeight: "800", color: "var(--secondary)" }}>Document Repository</h2>
            <p style={{ color: "var(--text-muted)" }}>Manage project artifacts and track version history (RS15/RS16).</p>
          </div>
          <span className="mgmt-badge" style={{ background: userRole === 'TEAM_LEAD' ? 'var(--primary)' : 'var(--slate-100)', color: userRole === 'TEAM_LEAD' ? 'white' : 'var(--secondary)' }}>
            {userRole === 'TEAM_LEAD' ? 'Management Access' : 'Contributor Access'}
          </span>
        </header>

        <div className="mgmt-layout-grid">
          {/* --- LEFT: FILE LIST --- */}
          <div>
            <div className="upload-zone">
              <span style={{ fontSize: "32px" }}>📂</span>
              <h4 style={{ margin: "10px 0 5px 0" }}>Click or Drag to Upload</h4>
              <p style={{ fontSize: "12px", color: "var(--text-muted)" }}>Supported: PDF, DOCX, PNG, JPG (Max 10MB)</p>
            </div>

            <div className="mgmt-card" style={{ padding: 0, overflow: 'hidden' }}>
              <table className="mgmt-table">
                <thead>
                  <tr>
                    <th>Document Name</th>
                    <th>Size</th>
                    <th>Version</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {docs.map((doc) => (
                    <tr key={doc.id}>
                      <td>
                        <div style={{ fontWeight: "600", color: "var(--secondary)" }}>{doc.name}</div>
                        <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>Uploaded by {doc.author}</div>
                      </td>
                      <td style={{ fontSize: "13px" }}>{doc.size}</td>
                      <td><span className="version-badge">{doc.version}</span></td>
                      <td style={{ textAlign: 'right' }}>
                        <button className="btn-delete-action" style={{ color: "var(--primary)", border: 'none', marginRight: '10px', background: 'none', cursor: 'pointer' }}>Download</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* --- RIGHT: VERSION HISTORY --- */}
          <div className="mgmt-card">
            <h3 className="mgmt-card-title">Version History</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginTop: "15px" }}>
              {history.map((h) => (
                <div key={h.id} style={{ borderLeft: "2px solid var(--slate-200)", paddingLeft: "15px", position: "relative", paddingBottom: "10px" }}>
                  <div style={{ position: "absolute", left: "-6px", top: "0", height: "10px", width: "10px", background: "var(--primary)", borderRadius: "50%" }}></div>
                  <div style={{ fontSize: "13px", fontWeight: "700", color: "var(--secondary)" }}>{h.version} - {h.file}</div>
                  <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>{h.action} • {h.time}</div>
                  <button className="rollback-btn" style={{ marginTop: "8px" }}>Rollback</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Documents;