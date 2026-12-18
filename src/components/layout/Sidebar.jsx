import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  PlusCircle,
  Ticket,
  Activity,
  Bell,
  User,
  LogOut,
  Clock,
  X,
} from 'lucide-react';
import logoMark from '../../assets/logo.svg';
import './Sidebar.css';

const PRIMARY_NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/counters', label: 'Book New Token', icon: PlusCircle },
  { to: '/my-tokens', label: 'My Tokens', icon: Ticket },
  { to: '/tracker', label: 'Live Queue', icon: Activity },
  { to: '/notifications', label: 'Notifications', icon: Bell, badge: '3' },
  { to: '/profile', label: 'Profile', icon: User },
];

/**
 * Reusable responsive Sidebar for the QueueLess User Dashboard.
 */
export function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          className="ql-sidebar-overlay"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`ql-sidebar ${isOpen ? 'ql-sidebar--open' : ''}`}
        aria-label="Sidebar navigation"
      >
        <div>
          <div className="ql-sidebar__mobile-head">
            <Link to="/dashboard" className="ql-sidebar__brand" onClick={onClose}>
              <img src={logoMark} alt="QueueLess logo" width={30} height={30} />
              <span>
                Queue<span>Less</span>
              </span>
            </Link>
            <button
              type="button"
              className="ql-sidebar__close"
              onClick={onClose}
              aria-label="Close sidebar"
            >
              <X size={18} />
            </button>
          </div>

          <div className="ql-sidebar__content">
            <div className="ql-sidebar__section">
              <p className="ql-sidebar__section-title">Menu</p>
              <nav className="ql-sidebar__nav">
                {PRIMARY_NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `ql-sidebar__link ${isActive ? 'ql-sidebar__link--active' : ''}`
                      }
                    >
                      <Icon size={18} />
                      <span className="ql-sidebar__link-text">{item.label}</span>
                      {item.badge && (
                        <span className="ql-sidebar__badge">{item.badge}</span>
                      )}
                    </NavLink>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>

        <div className="ql-sidebar__bottom">
          <div className="ql-sidebar__footer-card">
            <div className="ql-sidebar__footer-icon">
              <Clock size={16} />
            </div>
            <div>
              <p className="ql-sidebar__footer-title">Active Token: A-047</p>
              <p className="ql-sidebar__footer-meta">Est. wait ~18 mins · Counter 01</p>
            </div>
            <Link to="/tracker" className="ql-sidebar__footer-cta" onClick={onClose}>
              Track live position →
            </Link>
          </div>

          <Link
            to="/login"
            onClick={onClose}
            className="ql-sidebar__link ql-sidebar__logout"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </Link>
        </div>
      </aside>
    </>
  );
}
