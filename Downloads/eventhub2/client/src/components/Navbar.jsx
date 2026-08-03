import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav className={`navbar ${isHome ? 'navbar-home' : 'navbar-solid'}`}>
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">🗓️</span> EventHub
        </Link>

        <div className="navbar-links">
          {user ? (
            <>
              <Link to="/events" className="nav-link">All Events</Link>
              {user.role === 'student' && (
                <Link to="/my-rsvps" className="nav-link">My RSVPs</Link>
              )}
              {(user.role === 'organizer' || user.role === 'admin') && (
                <>
                  <Link to="/dashboard" className="nav-link">Dashboard</Link>
                  <Link to="/events/new" className="nav-btn-outline">+ Create</Link>
                </>
              )}
              <Link to="/profile" className="nav-link">
                <span className="nav-avatar">{user.name?.[0]?.toUpperCase()}</span>
              </Link>
              <button className="nav-btn-solid" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/events" className="nav-link">All Events</Link>
              <Link to="/auth" className="nav-btn-solid">Sign in</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}