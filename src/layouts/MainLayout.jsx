import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar, Footer } from '../components/layout';
import './MainLayout.css';

/**
 * Public marketing & overview layout with top Navbar and full Footer.
 */
export function MainLayout() {
  return (
    <div className="ql-main-layout">
      <Navbar variant="public" />
      <main className="ql-main-layout__content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
