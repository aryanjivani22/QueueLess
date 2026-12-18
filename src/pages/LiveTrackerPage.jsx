import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Clock,
  Users,
  SkipForward,
  RotateCcw,
  CheckCircle2,
  Bell,
} from 'lucide-react';
import { Card, StatusBadge, Button, LoadingIndicator } from '../components/ui';
import './LiveTrackerPage.css';

export function LiveTrackerPage({ tokens = [] }) {
  const activeTokens = tokens.filter(
    (t) => t.status === 'waiting' || t.status === 'serving'
  );
  const primaryToken = activeTokens[0] || tokens[0];

  const [simulatedStepsAhead, setSimulatedStepsAhead] = useState(
    primaryToken ? primaryToken.positionInQueue : 4
  );

  const isNowServing = simulatedStepsAhead === 0;
  const progressPercent = isNowServing
    ? 100
    : Math.max(15, Math.min(95, 100 - simulatedStepsAhead * 15));

  const currentNumberIndex = Math.max(42, 47 - simulatedStepsAhead);
  const simulatedNowServing = `A-0${currentNumberIndex}`;

  if (!primaryToken) {
    return (
      <Card padding="lg" className="ql-empty-state">
        <h2>No Active Token to Track</h2>
        <p>Book a digital token from any open service counter to track your live position.</p>
        <Link to="/counters">
          <Button>Browse Service Counters</Button>
        </Link>
      </Card>
    );
  }

  return (
    <div className="ql-tracker-page ql-fade-in">
      <div className="ql-page-header">
        <div>
          <h1 className="ql-page-title">Live Queue Tracker</h1>
          <p className="ql-page-subtitle">
            Real-time queue status and turn estimation for your active digital token.
          </p>
        </div>

        <div className="ql-tracker-controls">
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<RotateCcw size={14} />}
            onClick={() => setSimulatedStepsAhead(primaryToken.positionInQueue || 4)}
          >
            Reset Preview
          </Button>
          <Button
            size="sm"
            leftIcon={<SkipForward size={14} />}
            disabled={isNowServing}
            onClick={() => setSimulatedStepsAhead((prev) => Math.max(0, prev - 1))}
          >
            Simulate Next Turn
          </Button>
        </div>
      </div>

      <div className="ql-tracker-grid">
        {/* Main Live Pass */}
        <Card className="ql-tracker-pass" padding="lg">
          <div className="ql-tracker-pass__head">
            <div>
              <span className="ql-tracker-pass__category">{primaryToken.category}</span>
              <h2 className="ql-tracker-pass__counter">{primaryToken.counterName}</h2>
              <p className="ql-tracker-pass__location">
                <MapPin size={14} />
                <span>{primaryToken.location}</span>
              </p>
            </div>
            <StatusBadge
              status={isNowServing ? 'serving' : 'waiting'}
              label={isNowServing ? 'Your Turn Now' : `${simulatedStepsAhead} Ahead`}
              pulse
            />
          </div>

          <div className="ql-tracker-pass__hero">
            <div className="ql-tracker-pass__token">
              <span>Your Digital Token</span>
              <strong>{primaryToken.tokenNumber}</strong>
            </div>

            <div className="ql-tracker-pass__divider" />

            <div className="ql-tracker-pass__serving">
              <span>Currently Serving</span>
              <strong>{isNowServing ? primaryToken.tokenNumber : simulatedNowServing}</strong>
            </div>
          </div>

          <div className="ql-tracker-progress">
            <div className="ql-tracker-progress__head">
              <span>Queue Progress</span>
              <strong>
                {isNowServing
                  ? 'Please proceed to Counter 01'
                  : `Est. ${simulatedStepsAhead * 4} mins remaining`}
              </strong>
            </div>
            <div className="ql-tracker-progress__track">
              <div
                className="ql-tracker-progress__fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="ql-tracker-pass__stats">
            <div className="ql-tracker-stat">
              <Users size={16} />
              <div>
                <span>Position</span>
                <strong>{isNowServing ? 'At Counter' : `#${simulatedStepsAhead} in line`}</strong>
              </div>
            </div>
            <div className="ql-tracker-stat">
              <Clock size={16} />
              <div>
                <span>Avg. Service Time</span>
                <strong>~4 mins / visitor</strong>
              </div>
            </div>
            <div className="ql-tracker-stat">
              <Bell size={16} />
              <div>
                <span>Alert Status</span>
                <strong>SMS & Web Active</strong>
              </div>
            </div>
          </div>
        </Card>

        {/* Side Details & Live Sync Indicator */}
        <div className="ql-tracker-side">
          <Card title="Queue Timeline" subtitle="Live counter progression">
            <ul className="ql-timeline">
              <li className="ql-timeline__item ql-timeline__item--done">
                <CheckCircle2 size={16} />
                <div>
                  <strong>Digital Token Issued</strong>
                  <span>{primaryToken.bookedAt} · Verified</span>
                </div>
              </li>
              <li
                className={`ql-timeline__item ${
                  simulatedStepsAhead <= 2 ? 'ql-timeline__item--done' : 'ql-timeline__item--active'
                }`}
              >
                <CheckCircle2 size={16} />
                <div>
                  <strong>Approaching Turn Alert</strong>
                  <span>Triggered when 2 visitors remain ahead</span>
                </div>
              </li>
              <li
                className={`ql-timeline__item ${
                  isNowServing ? 'ql-timeline__item--done' : ''
                }`}
              >
                <CheckCircle2 size={16} />
                <div>
                  <strong>Counter Check-In</strong>
                  <span>Show token {primaryToken.tokenNumber} at the window</span>
                </div>
              </li>
            </ul>
          </Card>

          <Card title="Connection Health" subtitle="UI preview indicator">
            <div className="ql-sync-box">
              <LoadingIndicator
                variant="dots"
                size="sm"
                label="Monitoring live counter updates..."
              />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
