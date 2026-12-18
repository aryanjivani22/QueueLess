import React, { useState } from 'react';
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

export function App() {
  const [tokens, setTokens] = useState(INITIAL_MY_TOKENS);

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

  return (
    <BrowserRouter>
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
          <Route path="/tracker" element={<LiveTrackerPage tokens={tokens} />} />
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

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
