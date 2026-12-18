
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Heart, User, LogOut } from 'lucide-react';
import { Button } from './ui/button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem('userToken')
  );

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem('userToken'));
  }, [location.pathname]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/donate', label: 'Donate Food' },
    { path: '/request', label: 'Request Food' },
    { path: '/how-it-works', label: 'How It Works' },
    { path: '/awareness', label: 'Awareness' },
    { path: '/contact', label: 'Contact' }
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    localStorage.removeItem('userToken');
    localStorage.removeItem('userData');
    setIsLoggedIn(false);
    setIsOpen(false);
    navigate('/login');
  };

  return (
    <nav className="navbar-custom">
      <div className="navbar-container">

        <Link
          to="/"
          className="navbar-brand"
          onClick={() => setIsOpen(false)}
        >
          <Heart className="brand-icon" />
          <span className="brand-text">Feed The Hunger</span>
        </Link>

        <button
          className="navbar-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`navbar-menu ${isOpen ? 'navbar-menu-open' : ''}`}>

          <ul className="navbar-links">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`navbar-link ${
                    isActive(link.path) ? 'navbar-link-active' : ''
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="navbar-cta">

            {isLoggedIn ? (
              <>
                <Link
                  to="/dashboard"
                  className="navbar-user-link"
                  onClick={() => setIsOpen(false)}
                >
                  <User size={17} />
                  Dashboard
                </Link>

                {location.pathname !== '/dashboard' && (
                  <button
                    className="navbar-logout-btn"
                    onClick={handleLogout}
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                )}
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="navbar-login-link"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Link>

                <Button asChild className="cta-button">
                  <Link
                    to="/register"
                    onClick={() => setIsOpen(false)}
                  >
                    Register
                  </Link>
                </Button>
              </>
            )}

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
