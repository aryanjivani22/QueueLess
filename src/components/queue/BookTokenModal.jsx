import React, { useState, useEffect } from 'react';
import { User, Phone, FileText, CheckCircle2, Ticket } from 'lucide-react';
import { Modal, Input, Button, StatusBadge } from '../ui';
import './BookTokenModal.css';

/**
 * Interactive frontend-only token booking modal preview.
 */
export function BookTokenModal({ counter, isOpen, onClose, onConfirmBooking }) {
  const [visitorName, setVisitorName] = useState('Aarav Mehta');
  const [phone, setPhone] = useState('+1 (555) 234-8910');
  const [purpose, setPurpose] = useState('');
  const [priority, setPriority] = useState('Standard');
  const [bookedToken, setBookedToken] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setBookedToken(null);
      setPurpose('');
      setPriority('Standard');
      setError('');
    }
  }, [isOpen, counter]);

  if (!counter) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!visitorName.trim()) {
      setError('Please enter the visitor name.');
      return;
    }

    const created = {
      id: `tok-${Date.now()}`,
      tokenNumber: counter.nextToken,
      counterId: counter.id,
      counterName: counter.name,
      location: counter.location,
      category: counter.category,
      visitorName: visitorName.trim(),
      phone: phone.trim() || 'Not provided',
      purpose: purpose.trim() || 'General Counter Assistance',
      status: 'waiting',
      nowServing: counter.nowServing,
      positionInQueue: counter.waitingCount + 1,
      estimatedWaitMins: (counter.waitingCount + 1) * counter.avgWaitMinutes,
      bookedAt: 'Just now',
      priority,
    };

    setBookedToken(created);
    if (onConfirmBooking) {
      onConfirmBooking(created);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={bookedToken ? 'Digital Token Issued' : `Book Token — ${counter.name}`}
      subtitle={
        bookedToken
          ? 'Present this digital token number when called at the counter.'
          : counter.location
      }
      footer={
        bookedToken ? (
          <>
            <Button variant="secondary" onClick={onClose}>
              Close
            </Button>
          </>
        ) : (
          <>
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" form="book-token-form" leftIcon={<Ticket size={16} />}>
              Confirm Digital Token
            </Button>
          </>
        )
      }
    >
      {bookedToken ? (
        <div className="ql-token-confirm">
          <div className="ql-token-confirm__badge">
            <CheckCircle2 size={28} />
          </div>
          <p className="ql-token-confirm__label">Your Assigned Token</p>
          <div className="ql-token-confirm__number">{bookedToken.tokenNumber}</div>
          <div className="ql-token-confirm__meta">
            <StatusBadge status="waiting" pulse />
            <span>Position #{bookedToken.positionInQueue} in queue</span>
            <span>Est. {bookedToken.estimatedWaitMins} mins</span>
          </div>
          <div className="ql-token-confirm__summary">
            <div>
              <span>Visitor</span>
              <strong>{bookedToken.visitorName}</strong>
            </div>
            <div>
              <span>Priority</span>
              <strong>{bookedToken.priority}</strong>
            </div>
            <div>
              <span>Service Note</span>
              <strong>{bookedToken.purpose}</strong>
            </div>
          </div>
        </div>
      ) : (
        <form id="book-token-form" className="ql-book-form" onSubmit={handleSubmit}>
          <div className="ql-book-form__preview">
            <div>
              <span>Next Token</span>
              <strong>{counter.nextToken}</strong>
            </div>
            <div>
              <span>Current Wait</span>
              <strong>{counter.estimatedWait}</strong>
            </div>
            <div>
              <span>Ahead of You</span>
              <strong>{counter.waitingCount} visitors</strong>
            </div>
          </div>

          <Input
            label="Visitor Full Name"
            placeholder="Enter your full name"
            value={visitorName}
            onChange={(e) => {
              setVisitorName(e.target.value);
              setError('');
            }}
            error={error}
            leftIcon={<User size={16} />}
            required
          />

          <div className="ql-book-form__row">
            <Input
              label="Mobile Number (SMS Alerts)"
              placeholder="+1 (555) 000-0000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              leftIcon={<Phone size={16} />}
            />

            <Input
              label="Visit Priority"
              as="select"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="Standard">Standard Queue</option>
              <option value="Priority">Senior / Accessibility Priority</option>
              <option value="Express">Document Drop-off (Express)</option>
            </Input>
          </div>

          <Input
            label="Reason for Visit"
            placeholder="e.g., Card replacement, lab check-in, permit pickup"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            leftIcon={<FileText size={16} />}
            helperText="UI preview only — no backend submission occurs."
          />
        </form>
      )}
    </Modal>
  );
}
