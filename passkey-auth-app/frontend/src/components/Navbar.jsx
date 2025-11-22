/**
 * Navigation Bar Component
 *
 * Displays the main navigation menu.
 * Shows different links based on authentication status.
 */
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const { authenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  /**
   * Handle logout
   */
  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  /**
   * Check if a link is active
   */
  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            🔐 Passkey Auth
          </Link>

          <div className="navbar-links">
            <Link to="/" className={`navbar-link ${isActive('/')}`}>
              Home
            </Link>

            {authenticated ? (
              <>
                <Link to="/dashboard" className={`navbar-link ${isActive('/dashboard')}`}>
                  Dashboard
                </Link>
                <Link to="/profile" className={`navbar-link ${isActive('/profile')}`}>
                  Profile
                </Link>
                <button onClick={handleLogout} className="btn btn-secondary">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className={`navbar-link ${isActive('/login')}`}>
                  Login
                </Link>
                <Link to="/register">
                  <button className="btn btn-primary">
                    Register
                  </button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
