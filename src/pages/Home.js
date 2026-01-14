import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

function Home() {
  return (
    <div className="home-container">
      {/* --- NAVIGATION --- */}
      <nav className="home-nav">
        <div className="nav-brand">
          NOVA<span style={{ color: "var(--primary)" }}>.</span>
        </div>
        <div className="nav-menu">
          <a href="#solutions" className="nav-link">Solutions</a>
          <a href="#platform" className="nav-link">Platform</a>
          <Link to="/login" className="nav-link">Login</Link>
          <Link to="/register" className="nav-link nav-link-btn">
            Get Started
          </Link>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="hero-wrapper">
        <div className="hero-badge">SYSTEMS ENGINEERING PLATFORM</div>
        <h1 className="hero-h1">
          Architect Better Systems <br />
          with <span style={{ color: "var(--primary)" }}>Nova Precision.</span>
        </h1>
        <p className="hero-p">
          An integrated workspace for requirements engineering, 
          UML modeling, and automated traceability. Bridge the gap 
          between architectural design and system deployment.
        </p>

        <div className="hero-btn-group">
          <Link to="/register">
            <button className="btn-home-primary">Start Free Trial</button>
          </Link>
          <button className="btn-home-secondary">View Technical Docs</button>
        </div>
      </section>

      {/* --- CORE MODULES SECTION --- */}
      <section id="solutions" className="solutions-section">
        <div className="section-header">
          <h2 className="section-title">Engineering Standards</h2>
          <div className="title-underline"></div>
        </div>

        <div className="feature-grid">
          <FeatureCard 
            module="REQ-ENGINE"
            title="Requirements Traceability" 
            text="Centralize functional specifications and stakeholder needs with robust versioning and impact analysis." 
          />
          <FeatureCard 
            module="UML-MODERNER"
            title="Standardized Modeling" 
            text="Develop compliant Class, Sequence, and Use Case diagrams within a high-fidelity vector environment." 
          />
          <FeatureCard 
            module="V-MODEL-SYNC"
            title="Verification Control" 
            text="Maintain bi-directional links between requirements and test protocols for full compliance visibility." 
          />
        </div>

        {/* COLLABORATION AREA */}
        <div className="collab-container">
          <div className="collab-content">
            <h3 className="collab-title">Enterprise Collaboration</h3>
            <div className="collab-list">
              <div className="collab-item">✓ Multi-user synchronous diagramming</div>
              <div className="collab-item">✓ Granular role-based access control</div>
              <div className="collab-item">✓ Automated documentation exports</div>
              <div className="collab-item">✓ End-to-end encrypted project data</div>
            </div>
          </div>
          <div className="iso-box">
             <p className="iso-label">Security Standard</p>
             <div className="iso-number">ISO 27001</div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="home-footer">
        <div>© 2026 Nova Engineering Global.</div>
        <div className="footer-links">
          <span>Privacy</span>
          <span>Terms</span>
          <span>Security Audit</span>
        </div>
      </footer>
    </div>
  );
}

/* Sub-component for Feature Cards */
const FeatureCard = ({ module, title, text }) => (
  <div className="f-card">
    <div className="f-card-module">{module}</div>
    <h4 className="f-card-h4">{title}</h4>
    <p className="f-card-p">{text}</p>
  </div>
);

export default Home;