import React, { useState } from 'react';
import { Link, NavLink, Outlet, useSearchParams } from 'react-router-dom';
import {
  Activity, Bell, BriefcaseBusiness, ChartNoAxesCombined, ChevronDown, ClipboardList,
  Command, LayoutDashboard, LogOut, Menu, Search, Settings, Users, X,
} from 'lucide-react';
import './OperationsLayout.css';

const ADMIN_LINKS = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/services', label: 'Manage Services', icon: BriefcaseBusiness },
  { to: '/admin/counters', label: 'Manage Counters', icon: Command },
  { to: '/admin/tokens', label: 'Manage Tokens', icon: ClipboardList },
  { to: '/admin/live-queue', label: 'Live Queue', icon: Activity },
  { to: '/admin/visitors', label: 'Visitors', icon: Users },
  { to: '/admin/reports', label: 'Reports & Analytics', icon: ChartNoAxesCombined },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];
const STAFF_LINKS = [
  { to: '/staff/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/staff/queue', label: 'Live Queue', icon: Activity },
];

export function OperationsLayout({ role = 'admin' }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const links = role === 'admin' ? ADMIN_LINKS : STAFF_LINKS;
  const isAdmin = role === 'admin';
  const search = searchParams.get('q') || '';

  const updateSearch = (event) => {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get('q');
    setSearchParams(value ? { q: String(value) } : {});
  };

  return (
    <div className="ops-shell">
      {sidebarOpen && <button className="ops-backdrop" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />}
      <aside className={`ops-sidebar ${sidebarOpen ? 'ops-sidebar--open' : ''}`}>
        <div className="ops-brand-row">
          <Link to={isAdmin ? '/admin/dashboard' : '/staff/dashboard'} className="ops-brand">
            <span className="ops-brand-mark">Q</span><span>Queue<span>Less</span></span>
          </Link>
          <button className="ops-icon-button ops-mobile-close" aria-label="Close menu" onClick={() => setSidebarOpen(false)}><X size={19} /></button>
        </div>
        <div className="ops-workspace"><span className="ops-workspace-icon">{isAdmin ? 'AD' : 'CS'}</span><span><strong>{isAdmin ? 'Admin workspace' : 'Staff workspace'}</strong><small>{isAdmin ? 'Operations' : 'Downtown branch'}</small></span><ChevronDown size={15} /></div>
        <p className="ops-nav-caption">WORKSPACE</p>
        <nav className="ops-nav">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to.endsWith('dashboard')} onClick={() => setSidebarOpen(false)} className={({ isActive }) => `ops-nav-link ${isActive ? 'is-active' : ''}`}>
              <Icon size={18} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        {isAdmin && <div className="ops-sidebar-bottom"><Link className="ops-nav-link" to="/staff/dashboard"><Users size={18} /><span>Staff preview</span></Link></div>}
        <div className="ops-sidebar-user"><span className="ops-avatar">{isAdmin ? 'AM' : 'PN'}</span><span><strong>{isAdmin ? 'Alex Morgan' : 'Priya Nair'}</strong><small>{isAdmin ? 'Administrator' : 'Counter staff'}</small></span><Link to="/login" title="Log out"><LogOut size={15} /><span>Log out</span></Link></div>
      </aside>

      <section className="ops-main">
        <header className="ops-topbar">
          <button className="ops-icon-button ops-menu-button" aria-label="Open navigation" onClick={() => setSidebarOpen(true)}><Menu size={20} /></button>
          <form className="ops-search" onSubmit={updateSearch}>
            <Search size={17} /><input name="q" defaultValue={search} placeholder="Search tokens, visitors..." aria-label="Search current page" />
            {search && <button type="button" aria-label="Clear search" onClick={() => setSearchParams({})}><X size={15} /></button>}
          </form>
          <div className="ops-topbar-actions">
            <div className="ops-notification-wrap"><button type="button" className="ops-icon-button ops-notification" aria-label="Notifications" aria-expanded={notificationsOpen} onClick={() => setNotificationsOpen((open) => !open)}><Bell size={19} /><i /></button>
              {notificationsOpen && <div className="ops-notification-menu"><strong>Notifications</strong><p><span />Three visitors are waiting at Counter 01.</p><p><span />Daily queue report is ready to view.</p></div>}
            </div>
            <div className="ops-profile-wrap">
              <button type="button" className="ops-profile-button" onClick={() => setProfileOpen((value) => !value)} aria-expanded={profileOpen}>
                <span className="ops-avatar">{isAdmin ? 'AM' : 'PN'}</span><span className="ops-profile-text"><strong>{isAdmin ? 'Alex Morgan' : 'Priya Nair'}</strong><small>{isAdmin ? 'Administrator' : 'Counter staff'}</small></span><ChevronDown size={15} />
              </button>
              {profileOpen && <div className="ops-profile-menu"><Link to={isAdmin ? '/admin/settings' : '/staff/dashboard'} onClick={() => setProfileOpen(false)}>Profile & preferences</Link><Link to="/login">Log out</Link></div>}
            </div>
          </div>
        </header>
        <main className="ops-content"><Outlet /></main>
      </section>
    </div>
  );
}
