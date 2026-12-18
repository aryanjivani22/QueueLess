import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Ticket,
  Users,
  Clock,
  LayoutGrid,
  PlusCircle,
  ArrowRight,
  MapPin,
} from 'lucide-react';
import { Button, Card, StatusBadge } from '../components/ui';
import { CounterCard } from '../components/queue/CounterCard';
import { BookTokenModal } from '../components/queue/BookTokenModal';
import { SERVICE_COUNTERS } from '../assets/mockData';
import './UserDashboardPage.css';

export function UserDashboardPage({ tokens = [], onBookToken }) {
  const [selectedCounter, setSelectedCounter] = useState(null);

  const activeToken =
    tokens.find((t) => t.status === 'waiting') ||
    tokens.find((t) => t.status === 'serving') ||
    null;

  const openServicesCount = SERVICE_COUNTERS.filter(
    (c) => c.status !== 'paused'
  ).length;

  const widgets = [
    {
      id: 'active-token',
      label: 'Active Token',
      value: activeToken ? activeToken.tokenNumber : 'None',
      meta: activeToken ? activeToken.counterName : 'No active queue booking',
      icon: Ticket,
      tone: 'primary',
    },
    {
      id: 'queue-position',
      label: 'Current Queue Position',
      value: activeToken
        ? activeToken.status === 'serving'
          ? 'Now Serving'
          : `#${activeToken.positionInQueue}`
        : '—',
      meta: activeToken
        ? activeToken.status === 'serving'
          ? 'Proceed to counter window'
          : `${activeToken.positionInQueue} visitors ahead of you`
        : 'Book a token to enter queue',
      icon: Users,
      tone: 'info',
    },
    {
      id: 'wait-time',
      label: 'Estimated Waiting Time',
      value: activeToken
        ? activeToken.status === 'serving'
          ? '0 mins'
          : `${activeToken.estimatedWaitMins} mins`
        : '—',
      meta: activeToken ? `Now serving ${activeToken.nowServing}` : 'Updated in real time',
      icon: Clock,
      tone: 'warning',
    },
    {
      id: 'available-services',
      label: 'Available Services',
      value: `${openServicesCount} Open`,
      meta: `Out of ${SERVICE_COUNTERS.length} total counters`,
      icon: LayoutGrid,
      tone: 'success',
    },
  ];

  return (
    <div className="ql-user-dash ql-fade-in">
      {/* Welcome Banner */}
      <Card className="ql-welcome-banner" padding="lg">
        <div className="ql-welcome-banner__inner">
          <div>
            <span className="ql-welcome-banner__eyebrow">Visitor Dashboard</span>
            <h1 className="ql-welcome-banner__title">Welcome back, Aarav Mehta</h1>
            <p className="ql-welcome-banner__subtitle">
              Track your live digital tokens, monitor estimated wait times, or reserve
              a new service counter in seconds.
            </p>
          </div>

          <div className="ql-welcome-banner__actions">
            <Link to="/counters">
              <Button size="lg" leftIcon={<PlusCircle size={18} />}>
                Book New Token
              </Button>
            </Link>
            {activeToken && (
              <Link to="/tracker">
                <Button size="lg" variant="secondary" rightIcon={<ArrowRight size={16} />}>
                  Track {activeToken.tokenNumber}
                </Button>
              </Link>
            )}
          </div>
        </div>
      </Card>

      {/* Dashboard Widgets */}
      <section aria-label="Queue overview widgets" className="ql-grid-4 ql-dash-widgets">
        {widgets.map((widget) => {
          const Icon = widget.icon;
          return (
            <Card key={widget.id} hoverable className="ql-widget-card" padding="md">
              <div className="ql-widget-card__top">
                <span className="ql-widget-card__label">{widget.label}</span>
                <span className={`ql-widget-card__icon ql-widget-card__icon--${widget.tone}`}>
                  <Icon size={18} />
                </span>
              </div>
              <strong className="ql-widget-card__value">{widget.value}</strong>
              <p className="ql-widget-card__meta">{widget.meta}</p>
            </Card>
          );
        })}
      </section>

      {/* Available Service Cards */}
      <section className="ql-dash-section">
        <div className="ql-page-header">
          <div>
            <h2 className="ql-dash-section__title">Available Services</h2>
            <p className="ql-page-subtitle">
              Select a service counter below to generate a digital token right away.
            </p>
          </div>
          <Link to="/counters">
            <Button variant="outline" size="sm" rightIcon={<ArrowRight size={14} />}>
              View All Services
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
      </section>

      {/* Recent Token Booking History */}
      <section className="ql-dash-section">
        <Card
          title="Recent Token Booking History"
          subtitle="Your latest virtual queue bookings and status updates"
          action={
            <Link to="/my-tokens">
              <Button variant="ghost" size="sm" rightIcon={<ArrowRight size={14} />}>
                All Tokens
              </Button>
            </Link>
          }
        >
          <div className="ql-history-table-wrap">
            <table className="ql-history-table">
              <thead>
                <tr>
                  <th>Token ID</th>
                  <th>Service Counter</th>
                  <th>Booked</th>
                  <th>Queue / Wait</th>
                  <th>Status</th>
                  <th className="ql-history-table__right">Action</th>
                </tr>
              </thead>
              <tbody>
                {tokens.slice(0, 5).map((token) => {
                  const isActive =
                    token.status === 'waiting' || token.status === 'serving';
                  return (
                    <tr key={token.id}>
                      <td className="ql-history-table__token">{token.tokenNumber}</td>
                      <td>
                        <div className="ql-history-table__service">
                          <strong>{token.counterName}</strong>
                          <span>
                            <MapPin size={12} /> {token.location}
                          </span>
                        </div>
                      </td>
                      <td>{token.bookedAt}</td>
                      <td>
                        {token.status === 'waiting'
                          ? `#${token.positionInQueue} · ~${token.estimatedWaitMins}m`
                          : token.status === 'serving'
                          ? 'At Window'
                          : '—'}
                      </td>
                      <td>
                        <StatusBadge
                          status={token.status}
                          pulse={isActive}
                          size="sm"
                        />
                      </td>
                      <td className="ql-history-table__right">
                        {isActive ? (
                          <Link to="/tracker">
                            <Button size="sm" variant="outline">
                              Track Live
                            </Button>
                          </Link>
                        ) : (
                          <Link to="/my-tokens">
                            <Button size="sm" variant="ghost">
                              Details
                            </Button>
                          </Link>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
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
