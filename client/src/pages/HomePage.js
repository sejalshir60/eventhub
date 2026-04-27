import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function HomePage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="home">

      {/* Hero */}
      <section className="hero">
        <div className="hero-badge">
          <span className="hero-badge-icon">⚡</span>
          Never miss a college event again
        </div>
        <h1 className="hero-title">
          Your College,<br />
          <span className="hero-title-blue">All in One Place</span>
        </h1>
        <p className="hero-sub">
          Discover events, RSVP instantly, and track everything you've registered<br />
          for — all in one place.
        </p>
        <div className="hero-actions">
          <button className="btn-hero-primary" onClick={() => navigate(user ? '/events' : '/auth')}>
            Browse Events
          </button>
          <button className="btn-hero-outline" onClick={() => navigate('/auth')}>
            {user ? 'Go to Dashboard' : 'Sign in with College ID'}
          </button>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-box">
            <div className="stat-box-icon">📅</div>
            <div className="stat-box-num">150+</div>
            <div className="stat-box-label">Events Hosted</div>
          </div>
          <div className="stat-box">
            <div className="stat-box-icon">👥</div>
            <div className="stat-box-num">2,400+</div>
            <div className="stat-box-label">Student RSVPs</div>
          </div>
          <div className="stat-box">
            <div className="stat-box-icon">🏫</div>
            <div className="stat-box-num">12+</div>
            <div className="stat-box-label">Departments</div>
          </div>
          <div className="stat-box">
            <div className="stat-box-icon">🎯</div>
            <div className="stat-box-num">98%</div>
            <div className="stat-box-label">Satisfaction Rate</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="features-header">
          <h2 className="features-title">Everything you need to stay connected</h2>
          <p className="features-sub">One platform for students, organizers, and admins.</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon blue">🔍</div>
            <h3>Discover Events</h3>
            <p>Browse technical, cultural, sports, and academic events — all filtered by category.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon indigo">🎟️</div>
            <h3>Instant RSVP</h3>
            <p>Reserve your seat in one click. Real-time seat tracking prevents overbooking.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon sky">📊</div>
            <h3>Organizer Dashboard</h3>
            <p>Create and manage events, track attendees, and monitor fill rates — all in one place.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon blue">🔐</div>
            <h3>Secure Login</h3>
            <p>JWT-based authentication keeps your account and data safe at all times.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon indigo">👤</div>
            <h3>Role-Based Access</h3>
            <p>Students, Organizers, and Admins each get the right tools for their role.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon sky">📋</div>
            <h3>My RSVPs</h3>
            <p>Track all events you've registered for. Cancel anytime before the event.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-box">
          <h2 className="cta-title">Ready to get started?</h2>
          <p className="cta-sub">Join hundreds of students already using EventHub.</p>
          <button className="btn-hero-primary" onClick={() => navigate('/auth')}>
            Create Free Account →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <span className="footer-brand">🗓️ EventHub</span>
          <span className="footer-copy">© 2025 EventHub. Built with MERN Stack.</span>
        </div>
      </footer>

    </div>
  );
}