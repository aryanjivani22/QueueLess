import React from 'react';
import { MapPin, Users, Clock, ArrowRight } from 'lucide-react';
import { Card, StatusBadge, Button } from '../ui';
import './CounterCard.css';

/**
 * Reusable CounterCard displaying live counter metrics and a booking CTA.
 */
export function CounterCard({ counter, onBook }) {
  const isPaused = counter.status === 'paused';

  return (
    <Card hoverable className="ql-counter-card">
      <div className="ql-counter-card__top">
        <span className="ql-counter-card__category">{counter.category}</span>
        <StatusBadge
          status={counter.status}
          pulse={counter.status === 'open'}
        />
      </div>

      <h3 className="ql-counter-card__title">{counter.name}</h3>
      <p className="ql-counter-card__location">
        <MapPin size={14} />
        <span>{counter.location}</span>
      </p>
      <p className="ql-counter-card__desc">{counter.description}</p>

      <div className="ql-counter-card__metrics">
        <div className="ql-counter-card__metric">
          <span className="ql-counter-card__metric-label">Now Serving</span>
          <strong className="ql-counter-card__metric-value ql-counter-card__metric-value--primary">
            {counter.nowServing}
          </strong>
        </div>
        <div className="ql-counter-card__metric">
          <span className="ql-counter-card__metric-label">Waiting</span>
          <strong className="ql-counter-card__metric-value">
            <Users size={14} />
            {counter.waitingCount}
          </strong>
        </div>
        <div className="ql-counter-card__metric">
          <span className="ql-counter-card__metric-label">Est. Wait</span>
          <strong className="ql-counter-card__metric-value">
            <Clock size={14} />
            {counter.estimatedWait}
          </strong>
        </div>
      </div>

      <div className="ql-counter-card__actions">
        <span className="ql-counter-card__next">
          Next token: <strong>{counter.nextToken}</strong>
        </span>
        <Button
          size="sm"
          disabled={isPaused}
          rightIcon={<ArrowRight size={14} />}
          onClick={() => onBook(counter)}
        >
          {isPaused ? 'Paused' : 'Book Token'}
        </Button>
      </div>
    </Card>
  );
}
