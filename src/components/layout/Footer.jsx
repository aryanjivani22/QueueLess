import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import logoMark from '../../assets/logo.svg';
import './Footer.css';

/**
 * Reusable Footer supporting full marketing layout (with contact info & useful links)
 * and compact dashboard footer.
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
            <Link to="/">Home</Link>
            <Link to="/counters">Counters</Link>
            <Link to="/tracker">Live Tracker</Link>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer id="contact" className="ql-footer">
      <div className="ql-container ql-footer__grid">
        <div className="ql-footer__brand-col">
          <Link to="/" className="ql-footer__brand">
            <img src={logoMark} alt="QueueLess logo" width={32} height={32} />
            <span>
              Queue<span>Less</span>
            </span>
          </Link>
          <p className="ql-footer__tagline">
            Skip physical waiting rooms. Book digital tokens, track your live
            position remotely, and arrive at the counter right on time.
          </p>
          <div className="ql-footer__badge">
            Trusted across Banking, Healthcare & Civic Desks
          </div>
        </div>

        <div>
          <h4 className="ql-footer__heading">Useful Links</h4>
          <ul className="ql-footer__list">
            <li><a href="/#home">Home</a></li>
            <li><a href="/#how-it-works">How It Works</a></li>
            <li><a href="/#features">Features</a></li>
            <li><Link to="/counters">Service Counters</Link></li>
            <li><Link to="/tracker">Live Queue Tracker</Link></li>
            <li><Link to="/desk">Counter Desk UI</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="ql-footer__heading">Services</h4>
          <ul className="ql-footer__list">
            <li><Link to="/counters">Retail Banking</Link></li>
            <li><Link to="/counters">Outpatient Diagnostics</Link></li>
            <li><Link to="/counters">Government & Registry</Link></li>
            <li><Link to="/counters">Telecom Support</Link></li>
            <li><Link to="/my-tokens">My Digital Tokens</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="ql-footer__heading">Contact Information</h4>
          <ul className="ql-footer__contact-list">
            <li>
              <Mail size={15} />
              <span>support@queueless.io</span>
            </li>
            <li>
              <Phone size={15} />
              <span>+1 (800) 555-0194</span>
            </li>
            <li>
              <MapPin size={15} />
              <span>420 Civic Tech Plaza, Suite 300, Austin, TX</span>
            </li>
            <li>
              <Clock size={15} />
              <span>Mon–Sat · 8:00 AM – 8:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="ql-container ql-footer__bottom">
        <p>© {year} QueueLess. All rights reserved.</p>
        <div className="ql-footer__bottom-links">
          <a href="/#features">Privacy</a>
          <a href="/#how-it-works">Terms</a>
          <span>Virtual Queue Booking System</span>
        </div>
      </div>
    </footer>
  );
}
