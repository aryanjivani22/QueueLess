import React from 'react';
import { Link } from 'react-router-dom';
import logoMark from '../../assets/logo.svg';
import './Footer.css';

/**
 * Reusable Footer supporting full marketing layout and compact dashboard footer.
 */
export function Footer({ compact = false }) {
  const year = new Date().getFullYear();

  if (compact) {
    return (
      <footer className="ql-footer ql-footer--compact">
        <div className="ql-footer__compact-inner">
          <p className="ql-footer__copy">
            © {year} QueueLess Virtual Queue System · UI Design Preview
          </p>
          <div className="ql-footer__compact-links">
            <Link to="/">Overview</Link>
            <Link to="/counters">Counters</Link>
            <Link to="/tracker">Live Tracker</Link>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="ql-footer">
      <div className="ql-container ql-footer__grid">
        <div className="ql-footer__brand-col">
          <Link to="/" className="ql-footer__brand">
            <img src={logoMark} alt="QueueLess logo" width={32} height={32} />
            <span>
              Queue<span>Less</span>
            </span>
          </Link>
          <p className="ql-footer__tagline">
            Skip physical waiting rooms. Book digital tokens, monitor live counter
            progress, and arrive right when it is your turn.
          </p>
        </div>

        <div>
          <h4 className="ql-footer__heading">Platform</h4>
          <ul className="ql-footer__list">
            <li><Link to="/counters">Browse Service Counters</Link></li>
            <li><Link to="/tracker">Live Queue Tracker</Link></li>
            <li><Link to="/my-tokens">My Digital Tokens</Link></li>
            <li><Link to="/desk">Counter Desk Preview</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="ql-footer__heading">Industries</h4>
          <ul className="ql-footer__list">
            <li><Link to="/counters">Retail Banking</Link></li>
            <li><Link to="/counters">Clinics & Diagnostics</Link></li>
            <li><Link to="/counters">Civic & Citizen Desks</Link></li>
            <li><Link to="/counters">Campus Support</Link></li>
          </ul>
        </div>
      </div>

      <div className="ql-container ql-footer__bottom">
        <p>© {year} QueueLess. Designed for effortless virtual queue experiences.</p>
        <span>Frontend UI Prototype · React 18 & Vite</span>
      </div>
    </footer>
  );
}
