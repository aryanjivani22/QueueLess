import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar, Sidebar, Footer } from '../components/layout';
import './DashboardLayout.css';

/**
 * Application workspace layout with top Navbar, responsive Sidebar, and compact Footer.
 */
export function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="ql-dashboard-layout">
      <Navbar
        variant="app"
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
      />

      <div className="ql-dashboard-layout__body">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <div className="ql-dashboard-layout__main-wrap">
          <main className="ql-dashboard-layout__main">
            <Outlet />
          </main>
          <Footer compact />
        </div>
      </div>
    </div>
  );
}
