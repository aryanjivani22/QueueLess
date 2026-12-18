import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Ticket, Bell, ArrowRight, Smartphone, ShieldCheck } from 'lucide-react';
import { Button, Modal, Input } from '../ui';
import logoMark from '../../assets/logo.svg';
import './Navbar.css';

/**
 * Reusable top Navbar supporting both public marketing links and dashboard mode controls.
 */
export function Navbar({ variant = 'public', onToggleSidebar }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [phoneInput, setPhoneInput] = useState('+1 (555) 234-8910');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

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

  const openLoginModal = () => {
    setMobileMenuOpen(false);
    setOtpSent(false);
    setOtpCode('');
    setLoginModalOpen(true);
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    if (!otpSent) {
      setOtpSent(true);
      return;
    }
    setLoginModalOpen(false);
    navigate('/my-tokens');
  };

  return (
    <>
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
                <Button
                  variant="ghost"
                  size="sm"
                  className="ql-navbar__login-btn"
                  onClick={openLoginModal}
                >
                  Login
                </Button>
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
                <div className="ql-navbar__status-pill" title="UI Preview Mode">
                  <span className="ql-navbar__live-dot" />
                  <span>Live Preview</span>
                </div>
                <Link
                  to="/tracker"
                  className="ql-navbar__icon-btn"
                  aria-label="Active queue notifications"
                  title="View Live Queue Tracker"
                >
                  <Bell size={18} />
                  <span className="ql-navbar__badge-dot" />
                </Link>
                {location.pathname !== '/counters' && (
                  <Link to="/counters">
                    <Button size="sm" leftIcon={<Ticket size={15} />}>
                      New Token
                    </Button>
                  </Link>
                )}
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
              <Button variant="secondary" fullWidth onClick={openLoginModal}>
                Login
              </Button>
              <Link to="/counters" onClick={() => setMobileMenuOpen(false)}>
                <Button fullWidth rightIcon={<ArrowRight size={15} />}>
                  Get Started
                </Button>
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* Frontend UI Preview Modal for OTP Login */}
      <Modal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        size="sm"
        title="OTP Visitor Login"
        subtitle="Quick mobile verification preview — no password or backend required."
        footer={
          <>
            <Button variant="secondary" onClick={() => setLoginModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="ql-otp-login-form">
              {otpSent ? 'Verify & View My Tokens' : 'Send OTP Code'}
            </Button>
          </>
        }
      >
        <form id="ql-otp-login-form" className="ql-otp-form" onSubmit={handleOtpSubmit}>
          <Input
            label="Mobile Number"
            value={phoneInput}
            onChange={(e) => setPhoneInput(e.target.value)}
            leftIcon={<Smartphone size={16} />}
            required
          />
          {otpSent && (
            <Input
              label="Enter 6-Digit OTP"
              placeholder="e.g. 482910"
              value={otpCode}
              onChange={(e) => setOtpCode(e.target.value)}
              leftIcon={<ShieldCheck size={16} />}
              helperText="UI preview only — enter any digits to view sample tokens."
              required
            />
          )}
        </form>
      </Modal>
    </>
  );
}
