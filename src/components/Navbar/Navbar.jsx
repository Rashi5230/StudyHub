import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase/firebase';
import { BookOpen, Menu, X, User, LogOut } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ user }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            <BookOpen size={32} />
            <span>StudyHub</span>
          </Link>

          <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
            <Link to="/" className="navbar-link" onClick={() => setIsMenuOpen(false)}>
              Home
            </Link>
            {user && (
              <Link to="/dashboard" className="navbar-link" onClick={() => setIsMenuOpen(false)}>
                Dashboard
              </Link>
            )}
            <Link to="/about" className="navbar-link" onClick={() => setIsMenuOpen(false)}>
              About
            </Link>
            <Link to="/tips" className="navbar-link" onClick={() => setIsMenuOpen(false)}>
              Study Tips
            </Link>
            <a href="#contact" className="navbar-link" onClick={() => setIsMenuOpen(false)}>
              Contact Us
            </a>
          </div>

          <div className="navbar-actions">
            {user ? (
              <div className="user-menu">
                <button className="user-button" onClick={toggleUserMenu}>
                  <User size={20} />
                  <span>{user.displayName || user.email}</span>
                </button>
                {isUserMenuOpen && (
                  <div className="user-dropdown">
                    <button onClick={handleSignOut} className="dropdown-item">
                      <LogOut size={16} />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="auth-buttons">
                <Link to="/login" className="btn btn-secondary btn-small">
                  Login
                </Link>
                <Link to="/signup" className="btn btn-primary btn-small">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          <button className="mobile-menu-toggle" onClick={toggleMenu}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;