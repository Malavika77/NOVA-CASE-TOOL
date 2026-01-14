import React, { useState } from "react";
import Sidebar from "../../components/Sidebar";
import "../../App.css";
import TopBar from "../../components/TopBar";

function Requirements() {
  const [requirements, setRequirements] = useState([
    { id: 1, title: "Login functionality", type: "Functional", priority: "High", status: "In Progress", description: "Users can log in using email and password" },
    { id: 2, title: "Generate UML diagrams", type: "Functional", priority: "Medium", status: "Pending", description: "Team members can create diagrams" },
  ]);

  const [newReq, setNewReq] = useState({ title: "", type: "Functional", priority: "Medium", status: "Pending", description: "" });

  // --- NEW UPDATE FUNCTION ---
  const updateRequirement = (id, field, value) => {
    setRequirements(requirements.map(req => 
      req.id === id ? { ...req, [field]: value } : req
    ));
  };

  const handleAdd = () => {
    if (!newReq.title) return;
    const id = requirements.length > 0 ? Math.max(...requirements.map(r => r.id)) + 1 : 1;
    setRequirements([...requirements, { id, ...newReq }]);
    setNewReq({ title: "", type: "Functional", priority: "Medium", status: "Pending", description: "" });
  };

  const handleDelete = (id) => {
    if(window.confirm("Delete this requirement?")) {
      setRequirements(requirements.filter((r) => r.id !== id));
    }
  };

  return (
    <div className="mgmt-container">
      <Sidebar role="TEAM_MEMBER" />
      
      <div className="mgmt-main-content">
        <TopBar />
        <header className="mgmt-header">
          <h2 style={{ fontSize: "28px", fontWeight: "700", color: "var(--secondary)" }}>Requirement Management</h2>
          <p style={{ color: "var(--text-muted)" }}>Define and track system specifications for NOVA.</p>
        </header>

        <div className="mgmt-layout-grid">
          
          {/* --- ADD NEW REQUIREMENT FORM --- */}
          <div className="mgmt-card">
            <h3 className="mgmt-card-title">Create New</h3>
            
            <div className="input-group">
              <label className="auth-label" style={{fontSize: '12px'}}>Title</label>
              <input
                type="text"
                className="auth-input"
                value={newReq.title}
                onChange={(e) => setNewReq({ ...newReq, title: e.target.value })}
                placeholder="Brief title..."
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <div className="input-group">
                <label className="auth-label" style={{fontSize: '12px'}}>Type</label>
                <select className="auth-input" value={newReq.type} onChange={(e) => setNewReq({ ...newReq, type: e.target.value })}>
                  <option value="Functional">Functional</option>
                  <option value="Non-Functional">Non-Functional</option>
                </select>
              </div>
              <div className="input-group">
                <label className="auth-label" style={{fontSize: '12px'}}>Priority</label>
                <select className="auth-input" value={newReq.priority} onChange={(e) => setNewReq({ ...newReq, priority: e.target.value })}>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
            </div>

            <div className="input-group">
              <label className="auth-label" style={{fontSize: '12px'}}>Description</label>
              <textarea
                className="auth-input"
                rows="4"
                value={newReq.description}
                onChange={(e) => setNewReq({ ...newReq, description: e.target.value })}
                style={{ resize: "none" }}
              />
            </div>

            <button onClick={handleAdd} className="btn-auth-submit">
              Add Requirement
            </button>
          </div>

          {/* --- REQUIREMENTS TABLE WITH INLINE EDITING --- */}
          <div className="table-wrapper">
            <table className="mgmt-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title & Description</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {requirements.map((req) => (
                  <tr key={req.id}>
                    <td><span style={{ color: "var(--text-muted)" }}>#</span>{req.id}</td>
                    <td>
                      <div style={{ fontWeight: "600", color: "var(--text-main)" }}>{req.title}</div>
                      <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>{req.type} • {req.description.substring(0, 30)}...</div>
                    </td>
                    
                    {/* INLINE PRIORITY EDIT */}
                    <td>
                      <select 
                        className="inline-select"
                        value={req.priority}
                        onChange={(e) => updateRequirement(req.id, "priority", e.target.value)}
                        style={getBadgeStyle(req.priority)}
                      >
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                      </select>
                    </td>

                    {/* INLINE STATUS EDIT */}
                    <td>
                      <select 
                        className="inline-select"
                        value={req.status}
                        onChange={(e) => updateRequirement(req.id, "status", e.target.value)}
                        style={getBadgeStyle(req.status)}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </td>

                    <td>
                      <button onClick={() => handleDelete(req.id)} className="btn-delete-action">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- HELPER FOR INLINE STYLING ---
const getBadgeStyle = (value) => {
  const base = {
    padding: "4px 8px",
    borderRadius: "6px",
    fontSize: "12px",
    fontWeight: "700",
    border: "none",
    cursor: "pointer",
    outline: "none"
  };

  if (value === "High" || value === "Completed") return { ...base, backgroundColor: "#dcfce7", color: "#166534" };
  if (value === "Medium" || value === "In Progress") return { ...base, backgroundColor: "#fef9c3", color: "#854d0e" };
  return { ...base, backgroundColor: "#fee2e2", color: "#991b1b" }; // Low / Pending
};

export default Requirements;