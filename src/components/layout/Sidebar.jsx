import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutGrid,
  Activity,
  Ticket,
  MonitorCheck,
  Home,
  Clock,
  X,
} from 'lucide-react';
import logoMark from '../../assets/logo.svg';
import './Sidebar.css';

const NAV_SECTIONS = [
  {
    title: 'Visitor Portal',
    items: [
      { to: '/counters', label: 'Service Counters', icon: LayoutGrid },
      { to: '/tracker', label: 'Live Queue Tracker', icon: Activity },
      { to: '/my-tokens', label: 'My Tokens', icon: Ticket },
    ],
  },
  {
    title: 'Operations Preview',
    items: [
      { to: '/desk', label: 'Counter Desk', icon: MonitorCheck },
      { to: '/', label: 'Landing Page', icon: Home, end: true },
    ],
  },
];

/**
 * Reusable responsive Sidebar for the application dashboard.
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
        <div className="ql-sidebar__mobile-head">
          <Link to="/" className="ql-sidebar__brand" onClick={onClose}>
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
          {NAV_SECTIONS.map((section) => (
            <div key={section.title} className="ql-sidebar__section">
              <p className="ql-sidebar__section-title">{section.title}</p>
              <nav className="ql-sidebar__nav">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `ql-sidebar__link ${isActive ? 'ql-sidebar__link--active' : ''}`
                      }
                    >
                      <Icon size={18} />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>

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
      </aside>
    </>
  );
}
