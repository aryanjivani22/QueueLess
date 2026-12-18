import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Download,
  Activity,
  PlusCircle,
  Calendar,
  Clock,
  MapPin,
  Users,
} from 'lucide-react';
import { Card, Button, StatusBadge } from '../ui';
import { TokenQrCode } from './TokenQrCode';
import './TokenConfirmationCard.css';

function escapeXml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Digital Token Confirmation Card shown after booking a token.
 */
export function TokenConfirmationCard({ token, onBookAnother }) {
  const [downloaded, setDownloaded] = useState(false);

  if (!token) return null;

  const handleDownloadToken = () => {
    const svgPass = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="320" viewBox="0 0 520 320" fill="none">
  <rect width="520" height="320" rx="20" fill="#F8FAFC"/>
  <rect x="16" y="16" width="488" height="288" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
  <rect x="16" y="16" width="488" height="72" rx="16" fill="#2563EB"/>
  <text x="36" y="48" fill="#BFDBFE" font-family="Inter, Arial, sans-serif" font-size="12" font-weight="700">QUEUELESS DIGITAL TOKEN PASS</text>
  <text x="36" y="74" fill="#FFFFFF" font-family="Inter, Arial, sans-serif" font-size="24" font-weight="800">${escapeXml(token.tokenNumber)}</text>
  <text x="484" y="60" text-anchor="end" fill="#FFFFFF" font-family="Inter, Arial, sans-serif" font-size="14" font-weight="700">${escapeXml(token.counterNumber)}</text>
  <text x="36" y="122" fill="#64748B" font-family="Inter, Arial, sans-serif" font-size="11" font-weight="600">SERVICE</text>
  <text x="36" y="142" fill="#0F172A" font-family="Inter, Arial, sans-serif" font-size="16" font-weight="700">${escapeXml(token.counterName)}</text>
  <text x="36" y="162" fill="#475569" font-family="Inter, Arial, sans-serif" font-size="12">${escapeXml(token.organization || token.location)}</text>
  <text x="36" y="200" fill="#64748B" font-family="Inter, Arial, sans-serif" font-size="11" font-weight="600">QUEUE POSITION</text>
  <text x="36" y="220" fill="#2563EB" font-family="Inter, Arial, sans-serif" font-size="15" font-weight="700">#${escapeXml(token.positionInQueue)} in Queue</text>
  <text x="200" y="200" fill="#64748B" font-family="Inter, Arial, sans-serif" font-size="11" font-weight="600">EST. WAITING TIME</text>
  <text x="200" y="220" fill="#0F172A" font-family="Inter, Arial, sans-serif" font-size="15" font-weight="700">${escapeXml(token.estimatedWaitMins)} mins</text>
  <text x="36" y="256" fill="#64748B" font-family="Inter, Arial, sans-serif" font-size="11" font-weight="600">BOOKED ON</text>
  <text x="36" y="276" fill="#0F172A" font-family="Inter, Arial, sans-serif" font-size="13" font-weight="600">${escapeXml(token.bookedDateTime || token.bookedAt)}</text>
</svg>`;

    const blob = new Blob([svgPass], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `QueueLess-Token-${token.tokenNumber}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2800);
  };

  return (
    <Card className="ql-token-confirm-card ql-fade-in" padding="none">
      <div className="ql-token-confirm-card__banner">
        <div className="ql-token-confirm-card__banner-left">
          <span className="ql-token-confirm-card__check">
            <CheckCircle2 size={22} />
          </span>
          <div>
            <h2>Digital Token Confirmed</h2>
            <p>Present this token or scan the QR code upon arrival at the service center.</p>
          </div>
        </div>
        <StatusBadge status="waiting" label="Confirmed · Active" pulse />
      </div>

      <div className="ql-token-confirm-card__body">
        <div className="ql-token-confirm-card__info">
          <div className="ql-token-confirm-card__hero-row">
            <div>
              <span className="ql-token-confirm-card__micro">Token Number</span>
              <div className="ql-token-confirm-card__number">{token.tokenNumber}</div>
            </div>
            <div className="ql-token-confirm-card__counter-pill">
              <span>Counter Number</span>
              <strong>{token.counterNumber}</strong>
            </div>
          </div>

          <div className="ql-token-confirm-card__service">
            <span className="ql-token-confirm-card__micro">Service Name</span>
            <h3>{token.counterName}</h3>
            <p>
              <MapPin size={14} /> {token.organization || token.location}
            </p>
          </div>

          <div className="ql-token-confirm-card__details-grid">
            <div className="ql-token-confirm-card__detail">
              <Users size={16} />
              <div>
                <span>Current Queue Position</span>
                <strong>#{token.positionInQueue} in Queue</strong>
              </div>
            </div>

            <div className="ql-token-confirm-card__detail">
              <Clock size={16} />
              <div>
                <span>Estimated Waiting Time</span>
                <strong>{token.estimatedWaitMins} mins</strong>
              </div>
            </div>

            <div className="ql-token-confirm-card__detail">
              <Calendar size={16} />
              <div>
                <span>Booking Date & Time</span>
                <strong>{token.bookedDateTime || token.bookedAt}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* QR Check-in Panel */}
        <div className="ql-token-confirm-card__qr-panel">
          <div className="ql-token-confirm-card__qr-box">
            <TokenQrCode value={`QUEUELESS-${token.tokenNumber}-${token.counterNumber}`} />
          </div>
          <span className="ql-token-confirm-card__qr-title">QR Code for Check-In</span>
          <p className="ql-token-confirm-card__qr-sub">
            Scan at the lobby kiosk or counter window
          </p>
        </div>
      </div>

      <div className="ql-token-confirm-card__actions">
        <div className="ql-token-confirm-card__left-actions">
          <Button
            leftIcon={<Download size={16} />}
            onClick={handleDownloadToken}
          >
            {downloaded ? 'Token Downloaded!' : 'Download Token'}
          </Button>
          <Link to="/tracker">
            <Button variant="outline" leftIcon={<Activity size={16} />}>
              Track Live Queue
            </Button>
          </Link>
        </div>

        <Button
          variant="ghost"
          leftIcon={<PlusCircle size={16} />}
          onClick={onBookAnother}
        >
          Book Another Token
        </Button>
      </div>
    </Card>
  );
}
