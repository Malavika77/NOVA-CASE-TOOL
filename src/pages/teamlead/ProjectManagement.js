import React, { useState } from "react";
import Sidebar from "../../components/Sidebar";
import "../../App.css";

function ProjectManagement() {
  const [tasks, setTasks] = useState([
    { id: "REQ-01", title: "Auth Module", assignee: "Kyle Reese", priority: "High", deadline: "2024-05-20" },
    { id: "REQ-02", title: "UML Canvas", assignee: "Sarah Connor", priority: "High", deadline: "2024-05-22" },
    { id: "REQ-03", title: "PDF Engine", assignee: "Unassigned", priority: "Medium", deadline: "2024-05-30" },
  ]);

  const teamMembers = ["Sarah Connor", "Kyle Reese", "Marcus Wright", "John Connor"];

  const handleAssign = (taskId, memberName) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, assignee: memberName } : task
    ));
  };

  return (
    <div className="mgmt-container">
      <Sidebar role="TEAM_LEAD" />

      <div className="mgmt-main-content">
        <header className="mgmt-header">
          <h2 style={{ fontSize: "28px", fontWeight: "800", color: "var(--secondary)" }}>Project Management</h2>
          <p style={{ color: "var(--text-muted)" }}>Delegate requirements and monitor delivery timelines.</p>
        </header>

        <div className="mgmt-card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="mgmt-table">
            <thead>
              <tr>
                <th>Requirement</th>
                <th>Assignee</th>
                <th>Priority</th>
                <th>Deadline</th>
                <th style={{ textAlign: 'right' }}>Management</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id}>
                  <td>
                    <div style={{ fontWeight: "700", color: "var(--secondary)" }}>{task.id}</div>
                    <div style={{ fontSize: "13px", color: "var(--text-muted)" }}>{task.title}</div>
                  </td>
                  <td>
                    <div className="assignee-info">
                      {task.assignee !== "Unassigned" && (
                        <div className="assignee-avatar">{task.assignee.charAt(0)}</div>
                      )}
                      <span style={{ fontSize: '14px', fontWeight: '500' }}>{task.assignee}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`priority-pill priority-${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                    {task.deadline}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <select 
                      className="uml-select" 
                      style={{ fontSize: '12px', padding: '4px' }}
                      onChange={(e) => handleAssign(task.id, e.target.value)}
                      value={task.assignee}
                    >
                      <option disabled value="Unassigned">Assign to...</option>
                      {teamMembers.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Project Summary */}
        <div style={{ marginTop: '24px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          <div className="stat-card">
            <div className="stat-label">Critical Gaps</div>
            <div className="stat-value" style={{ color: '#ef4444' }}>
              {tasks.filter(t => t.priority === "High" && t.assignee === "Unassigned").length}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Assigned Tasks</div>
            <div className="stat-value">
              {tasks.filter(t => t.assignee !== "Unassigned").length}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Upcoming Deadlines</div>
            <div className="stat-value" style={{ color: 'var(--primary)' }}>2</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectManagement;