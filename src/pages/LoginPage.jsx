import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight, Smartphone, Lock } from 'lucide-react';
import { AuthLayout } from '../layouts/AuthLayout';
import { Button } from '../components/ui';
import logoMark from '../assets/logo.svg';
import './AuthPages.css';

export function LoginPage() {
  const navigate = useNavigate();
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  const handleMobileChange = (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
    setMobile(digitsOnly);
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mobile.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setSending(true);
    setTimeout(() => {
      setSending(false);
      navigate('/verify-otp', {
        state: { phone: `+91 ${mobile.slice(0, 5)} ${mobile.slice(5)}` },
      });
    }, 350);
  };

  return (
    <AuthLayout illustrationMode="login">
      <div className="ql-auth-card ql-fade-in">
        <div className="ql-auth-card__logo-badge">
          <img src={logoMark} alt="QueueLess" width={36} height={36} />
        </div>

        <h1 className="ql-auth-card__title">Welcome to QueueLess</h1>
        <p className="ql-auth-card__subtitle">Login to book your digital token.</p>

        <form className="ql-auth-form" onSubmit={handleSubmit} noValidate>
          <div className={`ql-phone-field ${error ? 'ql-phone-field--error' : ''}`}>
            <label className="ql-phone-field__label" htmlFor="ql-mobile-input">
              Mobile Number
            </label>
            <div className="ql-phone-field__control">
              <div className="ql-phone-field__prefix" aria-label="Country code India">
                <span className="ql-phone-field__flag" aria-hidden="true">IN</span>
                <span>+91</span>
              </div>
              <input
                id="ql-mobile-input"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="98765 43210"
                className="ql-phone-field__input"
                value={mobile}
                onChange={handleMobileChange}
              />
              <span className="ql-phone-field__icon" aria-hidden="true">
                <Smartphone size={17} />
              </span>
            </div>
            {error ? (
              <p className="ql-phone-field__hint ql-phone-field__hint--error">{error}</p>
            ) : (
              <p className="ql-phone-field__hint">
                We will send a 6-digit one-time verification code via SMS.
              </p>
            )}
          </div>

          <Button
            type="submit"
            size="lg"
            fullWidth
            loading={sending}
            rightIcon={<ArrowRight size={17} />}
            className="ql-auth-submit"
          >
            Send OTP
          </Button>
        </form>

        <div className="ql-auth-card__footer">
          <span className="ql-auth-card__security">
            <Lock size={14} /> Passwordless & secure OTP login
          </span>
          <Link to="/verify-otp" className="ql-auth-card__alt-link">
            Preview OTP screen →
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
