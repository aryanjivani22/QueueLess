import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  LayoutGrid,
  Ticket,
  Activity,
  Store,
  KeyRound,
  QrCode,
  BellRing,
  Users,
  MonitorCheck,
  CheckCircle2,
  Star,
  Sparkles,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import { Button, Card } from '../components/ui';
import { CounterCard } from '../components/queue/CounterCard';
import { BookTokenModal } from '../components/queue/BookTokenModal';
import { HeroIllustration } from '../components/queue/HeroIllustration';
import {
  SERVICE_COUNTERS,
  HOMEPAGE_STATS,
  TESTIMONIALS,
} from '../assets/mockData';
import './LandingPage.css';

const HOW_IT_WORKS_STEPS = [
  {
    step: 'Step 1',
    icon: LayoutGrid,
    title: 'Select Service',
    description:
      'Choose the branch or department counter you need and check live wait times upfront.',
  },
  {
    step: 'Step 2',
    icon: Ticket,
    title: 'Generate Token',
    description:
      'Confirm your visit details in seconds to receive an instant digital token number.',
  },
  {
    step: 'Step 3',
    icon: Activity,
    title: 'Track Live Queue',
    description:
      'Monitor real-time counter movement and queue position directly from your phone.',
  },
  {
    step: 'Step 4',
    icon: Store,
    title: 'Visit Counter',
    description:
      'Walk up to the desk right when your token is called—zero lobby waiting required.',
  },
];

const FEATURES = [
  {
    icon: KeyRound,
    title: 'OTP Login',
    badge: 'Fast Access',
    description:
      'Verify visitors in seconds with passwordless mobile OTP authentication—no lengthy sign-up forms.',
  },
  {
    icon: Ticket,
    title: 'Digital Token Generation',
    badge: 'Instant Pass',
    description:
      'Issue unique, tamper-proof virtual tokens with accurate queue numbers and priority tags.',
  },
  {
    icon: Activity,
    title: 'Live Queue Tracking',
    badge: 'Real-Time',
    description:
      'Watch currently serving numbers and remaining wait estimates update dynamically on any screen.',
  },
  {
    icon: QrCode,
    title: 'QR Check-in',
    badge: 'Contactless',
    description:
      'Scan a counter QR code at arrival or at the kiosk to confirm presence and join immediately.',
  },
  {
    icon: BellRing,
    title: 'Push Notifications',
    badge: 'Smart Alerts',
    description:
      'Receive timely reminders when two turns remain ahead so you never miss your service window.',
  },
];

const STAT_ICONS = {
  visitors: Users,
  counters: MonitorCheck,
  tokens: CheckCircle2,
};

export function LandingPage({ onBookToken }) {
  const [selectedCounter, setSelectedCounter] = useState(null);

  const handleScrollToHowItWorks = () => {
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="ql-landing">
      {/* 1. Hero Section */}
      <section id="home" className="ql-hero">
        <div className="ql-container ql-hero__grid">
          <div className="ql-hero__copy">
            <div className="ql-hero__eyebrow">
              <Sparkles size={14} />
              <span>Virtual Queue Booking System</span>
            </div>

            <h1 className="ql-hero__title">
              Skip the Wait. <span>Book Your Spot.</span>
            </h1>

            <p className="ql-hero__subtitle">
              Join queues digitally and track your live position without waiting
              onsite.
            </p>

            <div className="ql-hero__actions">
              <Link to="/counters">
                <Button size="lg" rightIcon={<ArrowRight size={17} />}>
                  Book Your Token
                </Button>
              </Link>
              <Button
                size="lg"
                variant="secondary"
                onClick={handleScrollToHowItWorks}
              >
                Learn More
              </Button>
            </div>

            <div className="ql-hero__trust">
              <span>
                <ShieldCheck size={16} /> Instant digital token
              </span>
              <span>
                <Clock size={16} /> Real-time wait estimates
              </span>
            </div>
          </div>

          <div className="ql-hero__visual">
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* 2. How It Works Section */}
      <section id="how-it-works" className="ql-section">
        <div className="ql-container">
          <div className="ql-section__head">
            <span className="ql-section__eyebrow">How It Works</span>
            <h2 className="ql-section__title">
              Four simple steps to zero waiting-room stress
            </h2>
            <p className="ql-section__subtitle">
              Book remotely, monitor your turn on mobile, and arrive only when
              your counter is ready.
            </p>
          </div>

          <div className="ql-grid-4">
            {HOW_IT_WORKS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.step} hoverable padding="lg" className="ql-step-card">
                  <div className="ql-step-card__top">
                    <div className="ql-step-icon">
                      <Icon size={21} />
                    </div>
                    <span className="ql-step-badge">{item.step}</span>
                  </div>
                  <h3 className="ql-step-title">{item.title}</h3>
                  <p className="ql-step-desc">{item.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Features Section */}
      <section id="features" className="ql-section ql-section--alt">
        <div className="ql-container">
          <div className="ql-section__head">
            <span className="ql-section__eyebrow">Platform Features</span>
            <h2 className="ql-section__title">
              Everything needed for effortless virtual queues
            </h2>
            <p className="ql-section__subtitle">
              Built with modern visitor convenience and seamless counter
              coordination in mind.
            </p>
          </div>

          <div className="ql-features-bento">
            {FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              const isHighlighted = index < 2;
              return (
                <Card
                  key={feature.title}
                  hoverable
                  padding="lg"
                  className={`ql-feature-card ${
                    isHighlighted ? 'ql-feature-card--wide' : ''
                  }`}
                >
                  <div className="ql-feature-card__top">
                    <div className="ql-feature-card__icon">
                      <Icon size={20} />
                    </div>
                    <span className="ql-feature-card__badge">{feature.badge}</span>
                  </div>
                  <h3 className="ql-feature-card__title">{feature.title}</h3>
                  <p className="ql-feature-card__desc">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Live Services Preview Section */}
      <section id="services" className="ql-section">
        <div className="ql-container">
          <div className="ql-page-header">
            <div>
              <span className="ql-section__eyebrow">Available Services</span>
              <h2 className="ql-section__title">Book a live service counter</h2>
              <p className="ql-page-subtitle">
                Inspect real-time queue activity and reserve a digital token right now.
              </p>
            </div>
            <Link to="/counters">
              <Button variant="outline" rightIcon={<ArrowRight size={15} />}>
                Explore All Services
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

      {/* 5. Statistics Section */}
      <section className="ql-stats-band">
        <div className="ql-container">
          <div className="ql-stats-band__grid">
            {HOMEPAGE_STATS.map((stat) => {
              const Icon = STAT_ICONS[stat.id] || Users;
              return (
                <div key={stat.id} className="ql-stat-tile">
                  <div className="ql-stat-tile__icon">
                    <Icon size={22} />
                  </div>
                  <div>
                    <span className="ql-stat-tile__label">{stat.label}</span>
                    <strong className="ql-stat-tile__value">{stat.value}</strong>
                    <p className="ql-stat-tile__detail">{stat.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Testimonials Section */}
      <section className="ql-section ql-section--alt">
        <div className="ql-container">
          <div className="ql-section__head">
            <span className="ql-section__eyebrow">Testimonials</span>
            <h2 className="ql-section__title">
              Loved by visitors and service teams
            </h2>
            <p className="ql-section__subtitle">
              See how organizations and everyday visitors reclaim hours every week.
            </p>
          </div>

          <div className="ql-grid-3">
            {TESTIMONIALS.map((item) => (
              <Card key={item.id} hoverable padding="lg" className="ql-testimonial-card">
                <div className="ql-testimonial-card__stars" aria-label="5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={15} fill="#2563EB" color="#2563EB" />
                  ))}
                </div>

                <p className="ql-testimonial-card__quote">“{item.quote}”</p>

                <div className="ql-testimonial-card__author">
                  <div className="ql-testimonial-card__avatar">{item.initials}</div>
                  <div>
                    <strong className="ql-testimonial-card__name">{item.name}</strong>
                    <span className="ql-testimonial-card__role">{item.role}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <section className="ql-cta-band">
        <div className="ql-container ql-cta-band__box">
          <div>
            <h2>Ready to skip the physical line?</h2>
            <p>
              Pick an active counter, generate your digital token, and track your
              live turn in seconds.
            </p>
          </div>
          <div className="ql-cta-band__actions">
            <Link to="/counters">
              <Button size="lg" variant="secondary" rightIcon={<ArrowRight size={16} />}>
                Book Your Token
              </Button>
            </Link>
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
