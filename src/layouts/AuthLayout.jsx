import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import logoMark from '../assets/logo.svg';
import { AuthIllustration } from '../components/auth/AuthIllustration';
import './AuthLayout.css';

/**
 * Shared split-screen responsive authentication layout for Login & OTP Verification.
 */
export function AuthLayout({ children, illustrationMode = 'login' }) {
  return (
    <div className="ql-auth-layout">
      <div className="ql-auth-layout__shell">
        {/* Left / Form Column */}
        <div className="ql-auth-layout__form-col">
          <div className="ql-auth-layout__topbar">
            <Link to="/" className="ql-auth-layout__brand">
              <img src={logoMark} alt="QueueLess logo" width={34} height={34} />
              <span>
                Queue<span>Less</span>
              </span>
            </Link>

            <Link to="/" className="ql-auth-layout__home-link">
              <ArrowLeft size={15} />
              <span>Back to Home</span>
            </Link>
          </div>

          <div className="ql-auth-layout__card-wrap">{children}</div>

          <p className="ql-auth-layout__note">
            Frontend UI preview · No real SMS or backend authentication is active.
          </p>
        </div>

        {/* Right / Illustration Panel */}
        <div className="ql-auth-layout__visual-col">
          <AuthIllustration mode={illustrationMode} />
        </div>
      </div>
    </div>
  );
}
