import React from "react";
import Sidebar from "../../components/Sidebar";
import "../../App.css";
import TopBar from "../../components/TopBar";

function TeamMemberDashboard() {
  return (
    <div className="mgmt-container">
      <Sidebar role="TEAM_MEMBER" />
      
      <div className="mgmt-main-content">
        {/* Welcome Header */}
        <TopBar />
        <header className="mgmt-header">
          <div style={{ marginBottom: "12px" }}>
             <span className="mgmt-badge" style={{ backgroundColor: "var(--primary)", color: 'white' }}>
                MEMBER WORKSPACE
             </span>
          </div>
          <h2 style={{ fontSize: "32px", fontWeight: "800", color: "var(--secondary)", margin: 0 }}>
            Internal Workspace
          </h2>
          <p style={{ fontSize: "16px", color: "var(--text-muted)", marginTop: "8px" }}>
            Central hub for system analysis, design, and quality assurance.
          </p>
        </header>

        {/* Dashboard Modules Grid */}
        <div style={{ marginBottom: "20px" }}>
          <h3 style={{ fontSize: "12px", fontWeight: "700", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "20px" }}>
            Software Engineering Suite
          </h3>
          
          <div className="dash-grid">
            <ModuleCard 
              title="Requirements" 
              description="Review and manage functional specifications and user stories." 
              count="14 Active"
            />
            <ModuleCard 
              title="UML Editor" 
              description="Create and edit class, use case, and sequence diagrams." 
              count="3 Diagrams"
            />
            <ModuleCard 
              title="Test Cases" 
              description="Define test scenarios and document quality assurance results." 
              count="0 Pending"
            />
            <ModuleCard 
              title="Traceability Matrix" 
              description="Link requirements to test cases and track coverage." 
              count="Up to date"
            />
          </div>
        </div>

        {/* Activity Feed Placeholder */}
        <div className="activity-placeholder">
          <div style={{ fontSize: "24px", marginBottom: "10px" }}>🕒</div>
          <p style={{ color: "var(--text-muted)", fontSize: "14px", margin: 0, fontWeight: "500" }}>
            Your recent activity and system notifications will appear here.
          </p>
        </div>
      </div>
    </div>
  );
}

// --- SUB-COMPONENT: MODULE CARD ---
const ModuleCard = ({ title, description, count }) => (
  <div className="module-card">
    <div>
      <h4 style={{ margin: "0 0 12px 0", color: "var(--secondary)", fontSize: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {title}
        <span style={{ color: "var(--primary)", fontSize: "16px" }}>&rarr;</span>
      </h4>
      <p style={{ margin: 0, fontSize: "14px", color: "var(--text-muted)", lineHeight: "1.6" }}>
        {description}
      </p>
    </div>
    
    <div style={{ 
      marginTop: "20px", 
      paddingTop: "15px", 
      borderTop: "1px solid var(--slate-50)", 
      fontSize: "12px", 
      fontWeight: "700", 
      color: "var(--primary)",
      textTransform: "uppercase" 
    }}>
      {count}
    </div>
  </div>
);

export default TeamMemberDashboard;