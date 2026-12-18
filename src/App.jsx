import React, { lazy, Suspense, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { DashboardLayout } from './layouts/DashboardLayout';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { VerifyOtpPage } from './pages/VerifyOtpPage';
import { UserDashboardPage } from './pages/UserDashboardPage';
import { CountersPage } from './pages/CountersPage';
import { LiveTrackerPage } from './pages/LiveTrackerPage';
import { MyTokensPage } from './pages/MyTokensPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { ProfilePage } from './pages/ProfilePage';
import { CounterDeskPage } from './pages/CounterDeskPage';
import { INITIAL_MY_TOKENS } from './assets/mockData';
import {
  INITIAL_ADMIN_COUNTERS,
  INITIAL_ADMIN_SERVICES,
  INITIAL_ADMIN_TOKENS,
  INITIAL_STAFF_QUEUE,
} from './assets/operationsData';
const OperationsLayout = lazy(() =>
  import('./layouts/OperationsLayout').then((module) => ({ default: module.OperationsLayout }))
);
const AdminPages = lazy(() =>
  import('./pages/AdminPages').then((module) => ({ default: module.AdminPages }))
);
const StaffPages = lazy(() =>
  import('./pages/StaffPages').then((module) => ({ default: module.StaffPages }))
);

export function App() {
  const [tokens, setTokens] = useState(INITIAL_MY_TOKENS);
  const [adminServices, setAdminServices] = useState(INITIAL_ADMIN_SERVICES);
  const [adminCounters, setAdminCounters] = useState(INITIAL_ADMIN_COUNTERS);
  const [adminTokens, setAdminTokens] = useState(INITIAL_ADMIN_TOKENS);
  const [staffQueue, setStaffQueue] = useState(INITIAL_STAFF_QUEUE);

  const handleBookToken = (newToken) => {
    setTokens((prev) => [newToken, ...prev]);
  };

  const handleCancelToken = (tokenId) => {
    setTokens((prev) =>
      prev.map((token) =>
        token.id === tokenId ? { ...token, status: 'cancelled' } : token
      )
    );
  };
  const adminPageProps = {
    services: adminServices,
    setServices: setAdminServices,
    counters: adminCounters,
    setCounters: setAdminCounters,
    tokens: adminTokens,
    setTokens: setAdminTokens,
  };
  const dashboardFallback = <div className="ops-route-loading" role="status">Loading workspace…</div>;

  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        {/* Public SaaS Overview */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<LandingPage onBookToken={handleBookToken} />} />
        </Route>

        {/* Authentication Screens */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/verify-otp" element={<VerifyOtpPage />} />

        {/* Authenticated User Dashboard & Workspace */}
        <Route element={<DashboardLayout />}>
          <Route
            path="/dashboard"
            element={
              <UserDashboardPage tokens={tokens} onBookToken={handleBookToken} />
            }
          />
          <Route
            path="/counters"
            element={<CountersPage onBookToken={handleBookToken} />}
          />
          <Route
            path="/book-token"
            element={<CountersPage onBookToken={handleBookToken} />}
          />
          <Route
            path="/tracker"
            element={<LiveTrackerPage tokens={tokens} onCancelToken={handleCancelToken} />}
          />
          <Route
            path="/live-queue"
            element={<LiveTrackerPage tokens={tokens} onCancelToken={handleCancelToken} />}
          />
          <Route
            path="/my-tokens"
            element={
              <MyTokensPage tokens={tokens} onCancelToken={handleCancelToken} />
            }
          />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/desk" element={<CounterDeskPage />} />
        </Route>

        <Route path="/admin" element={<Suspense fallback={dashboardFallback}><OperationsLayout role="admin" /></Suspense>}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminPages {...adminPageProps} />} />
          <Route path="services" element={<AdminPages {...adminPageProps} />} />
          <Route path="counters" element={<AdminPages {...adminPageProps} />} />
          <Route path="tokens" element={<AdminPages {...adminPageProps} />} />
          <Route path="live-queue" element={<AdminPages {...adminPageProps} />} />
          <Route path="visitors" element={<AdminPages {...adminPageProps} />} />
          <Route path="reports" element={<AdminPages {...adminPageProps} />} />
          <Route path="settings" element={<AdminPages {...adminPageProps} />} />
        </Route>

        <Route path="/staff" element={<Suspense fallback={dashboardFallback}><OperationsLayout role="staff" /></Suspense>}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<StaffPages queue={staffQueue} setQueue={setStaffQueue} />} />
          <Route path="queue" element={<StaffPages queue={staffQueue} setQueue={setStaffQueue} />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
