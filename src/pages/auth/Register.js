import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../../App.css";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("TEAM_MEMBER");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Register Attempt:", { name, email, password, role });
    alert("Registration successful! Redirecting to login...");
    navigate("/login");
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <h2 className="auth-logo-text">NOVA</h2>
          <p className="auth-subtitle">Create your workspace account</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className="input-group">
            <label className="auth-label">Full Name</label>
            <input
              type="text"
              className="auth-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Alex Rivera"
              required
            />
          </div>

          {/* Email */}
          <div className="input-group">
            <label className="auth-label">Work Email</label>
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
            <label className="auth-label">Password</label>
            <input
              type="password"
              className="auth-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 8 characters"
              required
            />
          </div>

          {/* Role */}
          <div className="input-group">
            <label className="auth-label">Workspace Role</label>
            <select
              className="auth-input"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{ cursor: 'pointer' }}
            >
              <option value="ADMIN">Administrator</option>
              <option value="TEAM_LEAD">Team Lead</option>
              <option value="TEAM_MEMBER">Team Member</option>
            </select>
          </div>

          <button type="submit" className="btn-auth-submit">
            Create Account
          </button>
        </form>

        <div className="auth-footer-text">
          Already have an account?{" "}
          <Link to="/login" className="auth-link">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Register;