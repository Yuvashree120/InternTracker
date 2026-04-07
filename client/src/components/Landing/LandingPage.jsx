import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './LandingPage.css';

const LandingPage = () => {
  const { user } = useAuth();

  // If user is already logged in, redirect them immediately to their dashboard
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="landing-wrapper">

      {/* Background Orbs */}
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      
      {/* Navbar for Landing */}
      <nav className="landing-nav">
        <div className="landing-brand">
          🎯 Intern<span className="text-gradient">Tracker</span>
        </div>
        <div className="landing-nav-links">
          {user ? (
            <Link to="/dashboard" className="btn-glow">Go to Dashboard</Link>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="btn-glow">Get Started</Link>
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="badge-animated">✨ The #1 Internship Platform</div>
          <h1 className="hero-title">
            Land your dream <br/>
            <span className="text-gradient">Internship</span> effortlessly.
          </h1>
          <p className="hero-subtitle">
            Track applications, discover tailored opportunities, and get real-time alerts. All in one beautifully designed workspace.
          </p>
          <div className="hero-cta">
            {user ? (
              <Link to="/dashboard" className="btn-primary-large">Enter Workspace &rarr;</Link>
            ) : (
              <Link to="/register" className="btn-primary-large">Start Tracking for Free &rarr;</Link>
            )}
          </div>
        </div>

        {/* Floating UI Elements (Hero Visuals) */}
        <div className="hero-visuals">
          <div className="glass-card float-slow card-1">
            <div className="card-header">
              <span className="status-dot green"></span> Update
            </div>
            <p><strong>Google</strong> moved your app to Interview Phase!</p>
          </div>
          <div className="glass-card float-medium card-2">
            <div className="card-header">
              <span className="status-dot purple"></span> AI Match
            </div>
            <p><strong>Frontend Engineer</strong> at Vercel (100% Match)</p>
          </div>
          <div className="glass-card float-fast card-3">
            <div className="card-header">
              <span className="status-dot blue"></span> Applied
            </div>
            <p>You applied to <strong>Stripe</strong> 2 days ago.</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2 className="section-title">Why choose Intern<span className="text-gradient">Tracker?</span></h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Kanban Tracker</h3>
            <p>Drag and drop your applications across status lanes. Never lose track of where you stand.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Smart Listings</h3>
            <p>Search via role, location, or skills. Boomark the best ones directly to your dashboard.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚨</div>
            <h3>Deadline Alerts</h3>
            <p>Get notified before deadlines slip. We keep your schedule tight and right.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <p>&copy; {new Date().getFullYear()} InternTracker. Designed with 💻 for students.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
