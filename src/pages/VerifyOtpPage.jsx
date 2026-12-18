import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, RotateCw, CheckCircle2 } from 'lucide-react';
import { AuthLayout } from '../layouts/AuthLayout';
import { Button } from '../components/ui';
import './AuthPages.css';

const OTP_LENGTH = 6;

export function VerifyOtpPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const phoneDisplay = location.state?.phone || '+91 98765 43210';

  const [otpDigits, setOtpDigits] = useState(Array(OTP_LENGTH).fill(''));
  const [error, setError] = useState('');
  const [timer, setTimer] = useState(30);
  const [resentNotice, setResentNotice] = useState(false);
  const [verifying, setVerifying] = useState(false);

  const inputRefs = useRef([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (timer <= 0) return undefined;
    const interval = setInterval(() => {
      setTimer((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const handleDigitChange = (index, rawValue) => {
    const digit = rawValue.replace(/\D/g, '').slice(-1);
    const updated = [...otpDigits];
    updated[index] = digit;
    setOtpDigits(updated);
    if (error) setError('');

    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
    if (!pasted) return;
    const updated = Array(OTP_LENGTH).fill('');
    pasted.split('').forEach((ch, idx) => {
      updated[idx] = ch;
    });
    setOtpDigits(updated);
    setError('');
    const focusIndex = Math.min(pasted.length, OTP_LENGTH - 1);
    inputRefs.current[focusIndex]?.focus();
  };

  const handleResend = () => {
    if (timer > 0) return;
    setOtpDigits(Array(OTP_LENGTH).fill(''));
    setTimer(30);
    setResentNotice(true);
    setError('');
    inputRefs.current[0]?.focus();
  };

  const handleVerify = (e) => {
    e.preventDefault();
    const code = otpDigits.join('');
    if (code.length < OTP_LENGTH) {
      setError('Please enter all 6 digits of the verification code.');
      return;
    }

    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      navigate('/dashboard');
    }, 350);
  };

  return (
    <AuthLayout illustrationMode="otp">
      <div className="ql-auth-card ql-fade-in">
        <Link to="/login" className="ql-back-link">
          <ArrowLeft size={15} />
          <span>Back to Login</span>
        </Link>

        <h1 className="ql-auth-card__title">Verify Your Number</h1>
        <p className="ql-auth-card__subtitle">
          Enter the 6-digit code sent to <strong>{phoneDisplay}</strong>.
        </p>

        <form className="ql-auth-form" onSubmit={handleVerify} noValidate>
          <div className="ql-otp-group">
            <label className="ql-phone-field__label">6-Digit OTP Code</label>
            <div className="ql-otp-boxes" onPaste={handlePaste}>
              {otpDigits.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  autoComplete={index === 0 ? 'one-time-code' : 'off'}
                  maxLength={1}
                  aria-label={`OTP digit ${index + 1}`}
                  className={`ql-otp-box ${digit ? 'ql-otp-box--filled' : ''} ${
                    error ? 'ql-otp-box--error' : ''
                  }`}
                  value={digit}
                  onChange={(e) => handleDigitChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                />
              ))}
            </div>

            {error && (
              <p className="ql-phone-field__hint ql-phone-field__hint--error">{error}</p>
            )}
            {resentNotice && !error && (
              <p className="ql-otp-resent-notice">
                <CheckCircle2 size={14} /> New OTP sent to {phoneDisplay} (preview).
              </p>
            )}
          </div>

          <div className="ql-otp-resend-row">
            <span>Didn’t receive the code?</span>
            <button
              type="button"
              className="ql-otp-resend-btn"
              onClick={handleResend}
              disabled={timer > 0}
            >
              <RotateCw size={13} />
              <span>{timer > 0 ? `Resend OTP in ${timer}s` : 'Resend OTP'}</span>
            </button>
          </div>

          <Button
            type="submit"
            size="lg"
            fullWidth
            loading={verifying}
            rightIcon={<ArrowRight size={17} />}
            className="ql-auth-submit"
          >
            Verify & Continue
          </Button>
        </form>
      </div>
    </AuthLayout>
  );
}
