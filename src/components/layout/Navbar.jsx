import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Ticket, Bell, ArrowRight } from 'lucide-react';
import { Button } from '../ui';
import logoMark from '../../assets/logo.svg';
import './Navbar.css';

/**
 * Reusable top Navbar supporting both public marketing links and dashboard mode controls.
 */
export function Navbar({ variant = 'public', onToggleSidebar }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isPublic = variant === 'public';

  const handleSectionLink = (e, sectionId) => {
    setMobileMenuOpen(false);
    if (location.pathname === '/') {
      e.preventDefault();
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <header className={`ql-navbar ${isPublic ? 'ql-navbar--public' : 'ql-navbar--app'}`}>
      <div className={`ql-navbar__inner ${isPublic ? 'ql-container' : ''}`}>
        <div className="ql-navbar__left">
          {!isPublic && (
            <button
              type="button"
              className="ql-navbar__sidebar-btn"
              onClick={onToggleSidebar}
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>
          )}

          <Link to="/" className="ql-navbar__brand">
            <img src={logoMark} alt="QueueLess logo" className="ql-navbar__logo" />
            <span className="ql-navbar__brand-text">
              Queue<span>Less</span>
            </span>
          </Link>
        </div>

        {isPublic && (
          <nav className="ql-navbar__links" aria-label="Primary navigation">
            <NavLink
              to="/"
              end
              onClick={(e) => handleSectionLink(e, 'home')}
              className={({ isActive }) =>
                `ql-navbar__link ${isActive ? 'ql-navbar__link--active' : ''}`
              }
            >
              Home
            </NavLink>
            <a
              href="/#how-it-works"
              onClick={(e) => handleSectionLink(e, 'how-it-works')}
              className="ql-navbar__link"
            >
              How It Works
            </a>
            <a
              href="/#services"
              onClick={(e) => handleSectionLink(e, 'services')}
              className="ql-navbar__link"
            >
              Services
            </a>
            <a
              href="/#contact"
              onClick={(e) => handleSectionLink(e, 'contact')}
              className="ql-navbar__link"
            >
              Contact
            </a>
          </nav>
        )}

        <div className="ql-navbar__actions">
          {isPublic ? (
            <>
              <Link to="/login" className="ql-navbar__login-btn">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link to="/counters" className="ql-navbar__cta-wrap">
                <Button size="sm" rightIcon={<ArrowRight size={15} />}>
                  Get Started
                </Button>
              </Link>
              <button
                type="button"
                className="ql-navbar__mobile-toggle"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </>
          ) : (
            <>
              <Link
                to="/notifications"
                className="ql-navbar__icon-btn"
                aria-label="Notifications"
                title="Notifications"
              >
                <Bell size={18} />
                <span className="ql-navbar__badge-dot" />
              </Link>

              {location.pathname !== '/counters' && (
                <Link to="/counters" className="ql-navbar__new-token-btn">
                  <Button size="sm" leftIcon={<Ticket size={15} />}>
                    Book New Token
                  </Button>
                </Link>
              )}

              <Link
                to="/profile"
                className="ql-navbar__profile"
                title="View Profile"
              >
                <span className="ql-navbar__avatar" aria-hidden="true">AM</span>
                <span className="ql-navbar__profile-info">
                  <strong>Aarav Mehta</strong>
                  <small>+91 98765 43210</small>
                </span>
              </Link>
            </>
          )}
        </div>
      </div>

      {isPublic && mobileMenuOpen && (
        <nav className="ql-navbar__mobile-drawer ql-fade-in" aria-label="Mobile navigation">
          <Link
            to="/"
            onClick={(e) => handleSectionLink(e, 'home')}
            className="ql-navbar__mobile-link ql-navbar__mobile-link--active"
          >
            Home
          </Link>
          <a
            href="/#how-it-works"
            onClick={(e) => handleSectionLink(e, 'how-it-works')}
            className="ql-navbar__mobile-link"
          >
            How It Works
          </a>
          <a
            href="/#services"
            onClick={(e) => handleSectionLink(e, 'services')}
            className="ql-navbar__mobile-link"
          >
            Services
          </a>
          <a
            href="/#contact"
            onClick={(e) => handleSectionLink(e, 'contact')}
            className="ql-navbar__mobile-link"
          >
            Contact
          </a>
          <div className="ql-navbar__mobile-actions">
            <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="secondary" fullWidth>
                Login
              </Button>
            </Link>
            <Link to="/counters" onClick={() => setMobileMenuOpen(false)}>
              <Button fullWidth rightIcon={<ArrowRight size={15} />}>
                Get Started
              </Button>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
