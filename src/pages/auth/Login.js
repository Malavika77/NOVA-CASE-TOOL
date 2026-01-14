import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../../App.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("TEAM_MEMBER");

  const handleSubmit = (e) => {
  e.preventDefault();
  localStorage.setItem("userRole", role); // Save role for the sidebar
  if (role === "ADMIN") navigate("/admin/dashboard");
  else if (role === "TEAM_LEAD") navigate("/teamlead/dashboard");
  else navigate("/teammember/dashboard");
};
  return (
    <div className="auth-page-wrapper">
      <div className="auth-card">
        {/* Header Section */}
        <div className="auth-header">
          <h1 className="auth-logo">NOVA</h1>
          <h2 className="auth-title">Welcome back</h2>
          <p className="auth-subtitle">Enter your credentials to access your workspace</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="input-group">
            <label className="auth-label">Email Address</label>
            <input
              type="email"
              className="auth-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              required
            />
          </div>

          {/* Password */}
          <div className="input-group">
            <div className="input-label-row">
              <label className="auth-label">Password</label>
              <span className="auth-link" style={{ fontSize: '12px', cursor: 'pointer' }}>Forgot?</span>
            </div>
            <input
              type="password"
              className="auth-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          {/* Role Selection */}
          <div className="input-group">
            <label className="auth-label">Login As</label>
            <select
              className="auth-input auth-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="ADMIN">Administrator</option>
              <option value="TEAM_LEAD">Team Lead</option>
              <option value="TEAM_MEMBER">Team Member</option>
            </select>
          </div>

          <button type="submit" className="btn-auth-submit">
            Sign In
          </button>
        </form>

        {/* Footer Link */}
        <div className="auth-footer-text">
          Don't have an account?{" "}
          <Link to="/register" className="auth-link">
            Create one for free
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;