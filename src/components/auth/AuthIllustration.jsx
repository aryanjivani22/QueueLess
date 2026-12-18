import React from 'react';
import { ShieldCheck, Smartphone, Ticket } from 'lucide-react';
import './AuthIllustration.css';

/**
 * Clean, minimal SaaS vector illustration for the QueueLess authentication screens.
 */
export function AuthIllustration({ mode = 'login' }) {
  const isOtp = mode === 'otp';

  return (
    <div className="ql-auth-illus">
      <div className="ql-auth-illus__badge">
        <ShieldCheck size={15} />
        <span>{isOtp ? 'Instant Mobile Verification' : 'Passwordless Queue Access'}</span>
      </div>

      <svg
        className="ql-auth-illus__svg"
        viewBox="0 0 420 330"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-labelledby="ql-auth-illus-title"
      >
        <title id="ql-auth-illus-title">
          {isOtp
            ? 'Illustration showing secure 6-digit OTP verification on mobile'
            : 'Illustration showing mobile login and digital queue token pass'}
        </title>

        {/* Soft Blue Backdrop Circles */}
        <circle cx="210" cy="165" r="138" fill="#EFF6FF" />
        <circle cx="332" cy="78" r="34" fill="#DBEAFE" />
        <circle cx="88" cy="246" r="28" fill="#DBEAFE" />

        {/* Stylized Smartphone */}
        <rect x="132" y="34" width="156" height="264" rx="26" fill="#0F172A" />
        <rect x="140" y="42" width="140" height="248" rx="20" fill="#FFFFFF" />
        <rect x="186" y="50" width="48" height="6" rx="3" fill="#E2E8F0" />

        {/* Top App Bar inside Phone */}
        <rect x="154" y="68" width="112" height="24" rx="8" fill="#EFF6FF" />
        <circle cx="166" cy="80" r="5" fill="#2563EB" />
        <rect x="177" y="77" width="60" height="6" rx="3" fill="#1E40AF" />

        {isOtp ? (
          <>
            {/* Shield Icon Circle */}
            <circle cx="210" cy="128" r="24" fill="#EFF6FF" />
            <path
              d="M210 116L220 120V128C220 134.5 215.7 139.8 210 142C204.3 139.8 200 134.5 200 128V120L210 116Z"
              fill="#2563EB"
            />
            <path
              d="M206 128.5L209 131.5L214.5 125.5"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* 6 OTP Boxes Preview */}
            <rect x="154" y="166" width="15" height="22" rx="5" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
            <rect x="173" y="166" width="15" height="22" rx="5" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
            <rect x="192" y="166" width="15" height="22" rx="5" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
            <rect x="211" y="166" width="15" height="22" rx="5" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
            <rect x="230" y="166" width="15" height="22" rx="5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="249" y="166" width="15" height="22" rx="5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />

            <circle cx="161.5" cy="177" r="2.5" fill="#2563EB" />
            <circle cx="180.5" cy="177" r="2.5" fill="#2563EB" />
            <circle cx="199.5" cy="177" r="2.5" fill="#2563EB" />
            <circle cx="218.5" cy="177" r="2.5" fill="#2563EB" />

            {/* Verify Button inside Phone */}
            <rect x="154" y="204" width="112" height="28" rx="9" fill="#2563EB" />
            <rect x="184" y="215" width="52" height="6" rx="3" fill="#FFFFFF" />

            {/* Verified Token Footer inside Phone */}
            <rect x="154" y="244" width="112" height="32" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
            <circle cx="170" cy="260" r="6" fill="#16A34A" />
            <rect x="182" y="255" width="66" height="5" rx="2.5" fill="#0F172A" />
            <rect x="182" y="264" width="44" height="4" rx="2" fill="#64748B" />
          </>
        ) : (
          <>
            {/* Digital Token Card inside Phone */}
            <rect x="154" y="106" width="112" height="72" rx="14" fill="#2563EB" />
            <rect x="166" y="118" width="46" height="6" rx="3" fill="#BFDBFE" />
            <text
              x="166"
              y="148"
              fill="#FFFFFF"
              fontSize="22"
              fontWeight="800"
              fontFamily="Inter, sans-serif"
            >
              A-047
            </text>
            <rect x="166" y="157" width="84" height="12" rx="6" fill="#1D4ED8" />

            {/* +91 Mobile Input Preview inside Phone */}
            <rect x="154" y="192" width="112" height="28" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
            <rect x="162" y="202" width="22" height="8" rx="4" fill="#DBEAFE" />
            <rect x="190" y="203" width="62" height="6" rx="3" fill="#64748B" />

            {/* Send OTP Button inside Phone */}
            <rect x="154" y="232" width="112" height="30" rx="9" fill="#2563EB" />
            <rect x="185" y="244" width="50" height="6" rx="3" fill="#FFFFFF" />
          </>
        )}

        {/* Floating Accent Cards */}
        <rect x="44" y="96" width="108" height="52" rx="14" fill="#FFFFFF" stroke="#E2E8F0" />
        <circle cx="66" cy="122" r="11" fill="#EFF6FF" />
        <rect x="84" y="114" width="52" height="6" rx="3" fill="#0F172A" />
        <rect x="84" y="125" width="38" height="5" rx="2.5" fill="#2563EB" />

        <rect x="268" y="208" width="112" height="54" rx="14" fill="#FFFFFF" stroke="#E2E8F0" />
        <circle cx="290" cy="235" r="11" fill="#F0FDF4" />
        <rect x="308" y="227" width="56" height="6" rx="3" fill="#0F172A" />
        <rect x="308" y="238" width="42" height="5" rx="2.5" fill="#16A34A" />
      </svg>

      <div className="ql-auth-illus__caption">
        <h3>{isOtp ? 'One-tap OTP security' : 'Book your digital token in seconds'}</h3>
        <p>
          {isOtp
            ? 'Your 6-digit verification keeps your active queue tokens and live turn alerts synced.'
            : 'Verify your mobile number once to reserve service counters and track your live position.'}
        </p>

        <div className="ql-auth-illus__pills">
          <span>
            <Smartphone size={14} /> +91 Instant OTP
          </span>
          <span>
            <Ticket size={14} /> Live Digital Pass
          </span>
        </div>
      </div>
    </div>
  );
}
