import React from "react";
import Sidebar from "../../components/Sidebar";
import "../../App.css";
import TopBar from "../../components/TopBar";

function Traceability() {
  // Simulating data from our other pages
  const requirements = [
    { id: "REQ-01", title: "Login functionality" },
    { id: "REQ-02", title: "Generate UML diagrams" },
    { id: "REQ-03", title: "PDF Export" },
    { id: "REQ-04", title: "User Profile Editing" },
  ];

  const testCases = [
    { id: "TC-01", reqId: "REQ-01", title: "Valid Login" },
    { id: "TC-02", reqId: "REQ-01", title: "Invalid Password" },
    { id: "TC-03", reqId: "REQ-02", title: "Class Diagram Save" },
  ];

  // Helper to find tests for a requirement
  const getTestsForReq = (reqId) => {
    return testCases.filter(tc => tc.reqId === reqId);
  };

  return (
    <div className="mgmt-container">
      <Sidebar role="TEAM_MEMBER" />

      <div className="mgmt-main-content">
        <TopBar />
        <header className="mgmt-header">
          <h2 style={{ fontSize: "28px", fontWeight: "800", color: "var(--secondary)" }}>Traceability Matrix</h2>
          <p style={{ color: "var(--text-muted)" }}>Ensuring full coverage between specifications and verification tests.</p>
        </header>

        <div className="matrix-card">
          <table className="mgmt-table">
            <thead>
              <tr>
                <th style={{ width: "150px" }}>Req ID</th>
                <th>Requirement Description</th>
                <th>Linked Test Cases</th>
                <th>Coverage Status</th>
              </tr>
            </thead>
            <tbody>
              {requirements.map((req) => {
                const linkedTests = getTestsForReq(req.id);
                const isCovered = linkedTests.length > 0;

                return (
                  <tr key={req.id}>
                    <td style={{ fontWeight: "700" }}>{req.id}</td>
                    <td style={{ color: "var(--secondary)", fontWeight: "500" }}>{req.title}</td>
                    <td>
                      {isCovered ? (
                        <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                          {linkedTests.map(tc => (
                            <span key={tc.id} className="mgmt-badge" style={{ background: '#f1f5f9', color: 'var(--primary)', border: '1px solid var(--slate-200)' }}>
                              {tc.id}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span style={{ color: 'var(--text-muted)', fontSize: '12px', fontStyle: 'italic' }}>No tests linked</span>
                      )}
                    </td>
                    <td>
                      <div className="coverage-indicator">
                        <span className={`dot ${isCovered ? 'dot-covered' : 'dot-gap'}`}></span>
                        <span style={{ color: isCovered ? '#059669' : '#dc2626' }}>
                          {isCovered ? 'Covered' : 'Gap Identified'}
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Matrix Legend */}
        <div style={{ marginTop: '30px', padding: '20px', borderRadius: '8px', background: '#f8fafc', border: '1px solid var(--slate-200)' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px' }}>Matrix Insight</h4>
          <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>
            Total Requirements: <strong>{requirements.length}</strong> | 
            Covered: <strong style={{color: '#10b981'}}>{requirements.filter(r => getTestsForReq(r.id).length > 0).length}</strong> | 
            Gaps: <strong style={{color: '#ef4444'}}>{requirements.filter(r => getTestsForReq(r.id).length === 0).length}</strong>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Traceability;