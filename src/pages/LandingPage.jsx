import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Smartphone,
  BellRing,
  ShieldCheck,
  Sparkles,
  Ticket,
  Activity,
} from 'lucide-react';
import { Button, Card, StatusBadge } from '../components/ui';
import { CounterCard } from '../components/queue/CounterCard';
import { BookTokenModal } from '../components/queue/BookTokenModal';
import { SERVICE_COUNTERS, PLATFORM_METRICS } from '../assets/mockData';
import './LandingPage.css';

const STEPS = [
  {
    icon: Ticket,
    title: '1. Choose a Counter',
    description:
      'Browse real-time wait times across banks, clinics, civic offices, and campus desks before leaving home.',
  },
  {
    icon: Smartphone,
    title: '2. Claim Digital Token',
    description:
      'Reserve your spot in seconds with zero paperwork and get an instant digital token ID on any device.',
  },
  {
    icon: BellRing,
    title: '3. Arrive Right on Time',
    description:
      'Watch your live queue position move forward and walk up to the counter only when it is your turn.',
  },
];

export function LandingPage({ onBookToken }) {
  const [selectedCounter, setSelectedCounter] = useState(null);

  return (
    <div className="ql-landing">
      {/* Hero Section */}
      <section className="ql-hero">
        <div className="ql-container ql-hero__grid">
          <div className="ql-hero__copy">
            <div className="ql-hero__eyebrow">
              <Sparkles size={14} />
              <span>Virtual Queue Booking System</span>
            </div>

            <h1 className="ql-hero__title">
              Skip the waiting room. Track your turn <span>from anywhere</span>.
            </h1>

            <p className="ql-hero__subtitle">
              QueueLess lets visitors book digital service tokens remotely, see
              accurate live queue positions, and arrive right when their counter
              calls their number.
            </p>

            <div className="ql-hero__actions">
              <Link to="/counters">
                <Button size="lg" rightIcon={<ArrowRight size={17} />}>
                  Browse Service Counters
                </Button>
              </Link>
              <Link to="/tracker">
                <Button size="lg" variant="secondary" leftIcon={<Activity size={17} />}>
                  View Live Tracker
                </Button>
              </Link>
            </div>

            <div className="ql-hero__trust">
              <span>
                <ShieldCheck size={16} /> No app download required
              </span>
              <span>
                <Clock size={16} /> Live estimated wait times
              </span>
            </div>
          </div>

          {/* Interactive Preview Card */}
          <div className="ql-hero__visual">
            <Card className="ql-hero-preview" padding="lg">
              <div className="ql-hero-preview__top">
                <div>
                  <span className="ql-hero-preview__tag">Live Token Pass</span>
                  <h3 className="ql-hero-preview__counter">
                    Retail Banking — Counter 01
                  </h3>
                </div>
                <StatusBadge status="waiting" label="3 Ahead" pulse />
              </div>

              <div className="ql-hero-preview__token-box">
                <div>
                  <span className="ql-hero-preview__label">Your Token</span>
                  <div className="ql-hero-preview__number">A-047</div>
                </div>
                <div className="ql-hero-preview__serving">
                  <span className="ql-hero-preview__label">Now Serving</span>
                  <strong>A-044</strong>
                </div>
              </div>

              <div className="ql-hero-preview__progress-wrap">
                <div className="ql-hero-preview__progress-head">
                  <span>Queue Progress</span>
                  <strong>~12 mins remaining</strong>
                </div>
                <div className="ql-hero-preview__bar">
                  <div className="ql-hero-preview__bar-fill" style={{ width: '74%' }} />
                </div>
              </div>

              <div className="ql-hero-preview__footer">
                <StatusBadge status="open" label="Counter Active" size="sm" />
                <Link to="/tracker" className="ql-hero-preview__link">
                  Open full tracker →
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="ql-metrics">
        <div className="ql-container ql-grid-4">
          {PLATFORM_METRICS.map((item) => (
            <Card key={item.label} className="ql-metric-card" padding="md">
              <span className="ql-metric-card__label">{item.label}</span>
              <strong className="ql-metric-card__value">{item.value}</strong>
              <span className="ql-metric-card__delta">{item.delta}</span>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="ql-section">
        <div className="ql-container">
          <div className="ql-section__head">
            <span className="ql-section__eyebrow">How QueueLess Works</span>
            <h2 className="ql-section__title">From booking to service in three steps</h2>
            <p className="ql-section__subtitle">
              Designed for clarity so visitors never have to guess when their turn is next.
            </p>
          </div>

          <div className="ql-grid-3">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <Card key={step.title} hoverable padding="lg">
                  <div className="ql-step-icon">
                    <Icon size={22} />
                  </div>
                  <h3 className="ql-step-title">{step.title}</h3>
                  <p className="ql-step-desc">{step.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live Counters Preview */}
      <section className="ql-section ql-section--alt">
        <div className="ql-container">
          <div className="ql-page-header">
            <div>
              <h2 className="ql-section__title">Live Service Counters</h2>
              <p className="ql-page-subtitle">
                Pick an active counter below to preview instant digital token booking.
              </p>
            </div>
            <Link to="/counters">
              <Button variant="outline" rightIcon={<ArrowRight size={15} />}>
                View all counters
              </Button>
            </Link>
          </div>

          <div className="ql-grid-3">
            {SERVICE_COUNTERS.slice(0, 3).map((counter) => (
              <CounterCard
                key={counter.id}
                counter={counter}
                onBook={setSelectedCounter}
              />
            ))}
          </div>
        </div>
      </section>

      <BookTokenModal
        counter={selectedCounter}
        isOpen={Boolean(selectedCounter)}
        onClose={() => setSelectedCounter(null)}
        onConfirmBooking={onBookToken}
      />
    </div>
  );
}
