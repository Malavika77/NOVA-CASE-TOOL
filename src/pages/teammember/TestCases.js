import React, { useState } from "react";
import Sidebar from "../../components/Sidebar";
import "../../App.css";
import TopBar from "../../components/TopBar";

function TestCases() {
  const [testCases, setTestCases] = useState([
    { id: "TC-01", reqId: "REQ-01", title: "Login Validation", steps: "1. Enter email\n2. Enter password\n3. Click Login", expected: "Dashboard should load", status: "Passed" },
    { id: "TC-02", reqId: "REQ-02", title: "Diagram Export", steps: "1. Open UML Editor\n2. Click Export PDF", expected: "File downloads successfully", status: "Untested" },
  ]);

  const [newTest, setNewTest] = useState({ reqId: "", title: "", steps: "", expected: "", status: "Untested" });

  const handleAdd = () => {
    if (!newTest.title || !newTest.reqId) return;
    const id = `TC-0${testCases.length + 1}`;
    setTestCases([...testCases, { ...newTest, id }]);
    setNewTest({ reqId: "", title: "", steps: "", expected: "", status: "Untested" });
  };

  return (
    <div className="mgmt-container">
      <Sidebar role="TEAM_MEMBER" />

      <div className="mgmt-main-content">
        <TopBar />
        <header className="mgmt-header">
          <h2 style={{ fontSize: "28px", fontWeight: "800", color: "var(--secondary)" }}>Test Case Suite</h2>
          <p style={{ color: "var(--text-muted)" }}>Define and execute quality assurance tests for your requirements.</p>
        </header>

        <div className="mgmt-layout-grid">
          {/* --- FORM: CREATE TEST CASE --- */}
          <div className="mgmt-card">
            <h3 className="mgmt-card-title">New Test Case</h3>
            
            <div className="input-group">
              <label className="auth-label" style={{fontSize: '12px'}}>Linked Req ID (e.g., REQ-01)</label>
              <input 
                type="text" className="auth-input" 
                value={newTest.reqId}
                onChange={(e) => setNewTest({...newTest, reqId: e.target.value})}
              />
            </div>

            <div className="input-group">
              <label className="auth-label" style={{fontSize: '12px'}}>Test Title</label>
              <input 
                type="text" className="auth-input" 
                value={newTest.title}
                onChange={(e) => setNewTest({...newTest, title: e.target.value})}
              />
            </div>

            <div className="input-group">
              <label className="auth-label" style={{fontSize: '12px'}}>Test Steps</label>
              <textarea 
                className="auth-input" rows="3" 
                value={newTest.steps}
                onChange={(e) => setNewTest({...newTest, steps: e.target.value})}
              />
            </div>

            <div className="input-group">
              <label className="auth-label" style={{fontSize: '12px'}}>Expected Result</label>
              <textarea 
                className="auth-input" rows="2" 
                value={newTest.expected}
                onChange={(e) => setNewTest({...newTest, expected: e.target.value})}
              />
            </div>

            <button onClick={handleAdd} className="btn-auth-submit">Create Test Case</button>
          </div>

          {/* --- TABLE: TEST REPOSITORY --- */}
          <div className="table-wrapper">
            <table className="mgmt-table">
              <thead>
                <tr>
                  <th>ID / Req</th>
                  <th>Test Details</th>
                  <th>Expected Result</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {testCases.map((tc) => (
                  <tr key={tc.id}>
                    <td>
                      <div style={{ fontWeight: "700", color: "var(--secondary)" }}>{tc.id}</div>
                      <div style={{ fontSize: "11px", color: "var(--primary)", fontWeight: "600" }}>{tc.reqId}</div>
                    </td>
                    <td>
                      <div style={{ fontWeight: "600", marginBottom: "4px" }}>{tc.title}</div>
                      <div className="test-steps-cell">{tc.steps}</div>
                    </td>
                    <td className="test-steps-cell">{tc.expected}</td>
                    <td>
                      <span className={`status-pill status-${tc.status.toLowerCase()}`}>
                        {tc.status}
                      </span>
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

export default TestCases;