import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, Bell, BellOff, CalendarClock, CheckCircle2, Clock3, MapPin,
  Phone, RotateCcw, SkipForward, Ticket, Users, XCircle,
} from 'lucide-react';
import { Button, Card, Modal, StatusBadge } from '../components/ui';
import { TokenQrCode } from '../components/queue/TokenQrCode';
import './LiveTrackerPage.css';

const TIMELINE_STAGES = [
  { title: 'Token Generated', detail: 'Your booking is confirmed.' },
  { title: 'Waiting in Queue', detail: 'You are in the service queue.' },
  { title: 'Almost Your Turn', detail: 'We will notify you when two people remain.' },
  { title: 'Please Visit Counter', detail: 'Show your QR code at the assigned counter.' },
  { title: 'Service Completed', detail: 'Thank you for using QueueLess.' },
];

export function LiveTrackerPage({ tokens = [], onCancelToken = () => {} }) {
  const activeTokens = tokens.filter((token) => ['waiting', 'serving'].includes(token.status));
  const [trackedTokenId] = useState(() => (activeTokens[0] || tokens[0])?.id);
  const primaryToken = tokens.find((token) => token.id === trackedTokenId) || activeTokens[0] || tokens[0];
  const initialPosition = primaryToken?.status === 'serving' ? 0 : primaryToken?.positionInQueue || 4;
  const [queuePosition, setQueuePosition] = useState(initialPosition);
  const [notificationEnabled, setNotificationEnabled] = useState(true);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [cancelled, setCancelled] = useState(false);
  const [serviceCompleted, setServiceCompleted] = useState(false);
  const isNowServing = queuePosition === 0;
  const isCompleted = serviceCompleted || primaryToken?.status === 'completed';
  const isCancelled = cancelled || primaryToken?.status === 'cancelled';
  const progressPercent = isCompleted ? 100 : isCancelled ? 0 : isNowServing ? 82 : Math.max(12, Math.min(68, 68 - queuePosition * 9));
  const tokenIndex = Number(primaryToken?.tokenNumber?.split('-')[1]) || 47;
  const servingIndex = Math.max(1, tokenIndex - queuePosition);
  const servingToken = isNowServing ? primaryToken?.tokenNumber : `${primaryToken?.tokenNumber?.split('-')[0] || 'A'}-${String(servingIndex).padStart(3, '0')}`;
  const remaining = Math.max(0, queuePosition * 4);
  const timelineCurrent = isCompleted ? 4 : isCancelled ? 0 : isNowServing ? 3 : queuePosition <= 2 ? 2 : 1;

  if (!primaryToken) {
    return <Card padding="lg" className="ql-empty-state"><h2>No Active Token to Track</h2><p>Book a digital token from any open service counter to track your live position.</p><Link to="/counters"><Button>Browse Service Counters</Button></Link></Card>;
  }

  const advanceQueue = () => {
    if (isNowServing) setServiceCompleted(true);
    else setQueuePosition((position) => Math.max(0, position - 1));
  };
  const resetQueue = () => {
    setQueuePosition(initialPosition);
    setServiceCompleted(false);
  };
  const confirmCancellation = () => {
    onCancelToken(primaryToken.id);
    setCancelled(true);
    setCancelOpen(false);
  };

  return <div className="ql-tracker-page ql-fade-in">
    <div className="ql-tracker-topline"><Link to="/dashboard"><ArrowLeft size={15} /> Back to dashboard</Link><span className="ql-demo-indicator"><i /> Demo queue updates</span></div>
    <div className="ql-page-header"><div><h1 className="ql-page-title">Live Queue Tracker</h1><p className="ql-page-subtitle">Follow your place in line and arrive just in time for your service.</p></div><div className="ql-tracker-controls"><Button variant="secondary" size="sm" leftIcon={<RotateCcw size={14} />} onClick={resetQueue}>Reset preview</Button><Button size="sm" leftIcon={<SkipForward size={14} />} disabled={isCompleted || isCancelled} onClick={advanceQueue}>{isNowServing ? 'Simulate completion' : 'Simulate next turn'}</Button></div></div>

    <section className="ql-live-stats" aria-label="Queue statistics">
      {[
        { icon: Ticket, label: 'Your token', value: primaryToken.tokenNumber, tone: 'blue' },
        { icon: Users, label: 'Queue position', value: isCancelled ? 'Cancelled' : isCompleted ? 'Done' : isNowServing ? 'At counter' : `#${queuePosition}`, tone: 'violet' },
        { icon: ActivityIcon, label: 'People waiting', value: isCancelled ? '—' : isNowServing || isCompleted ? '0' : String(queuePosition + 2), tone: 'amber' },
        { icon: Clock3, label: 'Est. waiting time', value: isCancelled ? '—' : isCompleted ? 'Done' : isNowServing ? 'Now' : `${remaining} min`, tone: 'green' },
      ].map(({ icon: Icon, label, value, tone }) => <Card key={label} className="ops-metric ql-live-stat" padding="md"><span className={`ops-metric-icon ops-metric-icon--${tone}`}><Icon size={18} /></span><strong>{value}</strong><span>{label}</span></Card>)}
    </section>

    <div className="ql-tracker-grid">
      <div className="ql-tracker-main">
        <Card className="ql-token-information" padding="lg">
          <div className="ql-token-information__head"><div><span className="ql-token-label">MY TOKEN</span><h2>{primaryToken.counterName}</h2><p><MapPin size={14} />{primaryToken.location}</p></div><StatusBadge status={isCancelled ? 'cancelled' : isCompleted ? 'completed' : isNowServing ? 'serving' : 'waiting'} label={isCancelled ? 'Cancelled' : isCompleted ? 'Completed' : isNowServing ? 'Please visit counter' : 'In queue'} pulse={!isCancelled && !isCompleted} /></div>
          <div className="ql-token-highlight"><div><span>Token number</span><strong>{primaryToken.tokenNumber}</strong></div><div><span>Currently serving</span><b>{isCancelled || isCompleted ? '—' : servingToken}</b></div></div>
          <div className="ql-token-meta"><div><CalendarClock size={16} /><span><small>Booked on</small><strong>{primaryToken.bookedAt}</strong></span></div><div><BriefcaseIcon /><span><small>Assigned counter</small><strong>{primaryToken.location?.split('—').pop()?.trim() || 'Counter 01'}</strong></span></div><div><Ticket size={16} /><span><small>Service</small><strong>{primaryToken.purpose || primaryToken.category}</strong></span></div></div>
          <div className="ql-progress-block"><div className="ql-progress-heading"><span>Queue progress</span><strong>{isCancelled ? 'Booking cancelled' : isCompleted ? 'Service completed' : isNowServing ? 'It is your turn' : `About ${remaining} minutes left`}</strong></div><div className="ql-progress-track" role="progressbar" aria-valuenow={progressPercent} aria-valuemin="0" aria-valuemax="100"><span style={{ width: `${progressPercent}%` }} /></div><div className="ql-progress-foot"><span>{isCancelled ? 'Token cancelled' : 'Queue entered'}</span><span>{isCancelled ? 'Queue closed' : isCompleted ? 'Complete' : isNowServing ? 'At the counter' : 'Your turn'}</span></div></div>
        </Card>

        <Card title="Your queue journey" subtitle="We’ll keep you updated as your turn gets closer." className="ql-journey-card"><ol className="ql-journey">{TIMELINE_STAGES.map((stage, index) => { const done = index < timelineCurrent || (isCancelled && index === 0); const current = index === timelineCurrent && !isCompleted && !isCancelled; return <li key={stage.title} className={`${done ? 'is-done' : ''} ${current ? 'is-current' : ''}`}><span className="ql-journey-marker">{done ? <CheckCircle2 size={16} /> : index + 1}</span><div><strong>{stage.title}</strong><small>{stage.detail}</small></div>{current && <span className="ql-journey-live">IN PROGRESS</span>}</li>; })}</ol></Card>
      </div>

      <aside className="ql-tracker-aside">
        <Card className="ql-checkin-card" title="Quick check-in" subtitle="Have this ready when you arrive."><div className="ql-qr-wrap"><TokenQrCode value={`QUEUELESS-${primaryToken.tokenNumber}`} size={154} /></div><strong className="ql-qr-token">{primaryToken.tokenNumber}</strong><p>Scan at the counter to check in</p><div className="ql-checkin-location"><MapPin size={15} /><span>{primaryToken.location}</span></div></Card>
        <Card title="Notifications" subtitle="Choose how you want queue updates."><button className={`ql-notification-toggle ${notificationEnabled ? 'is-enabled' : ''}`} onClick={() => setNotificationEnabled((enabled) => !enabled)} aria-pressed={notificationEnabled}><span className="ql-notification-icon">{notificationEnabled ? <Bell size={17} /> : <BellOff size={17} />}</span><span><strong>{notificationEnabled ? 'Queue alerts on' : 'Queue alerts off'}</strong><small>{notificationEnabled ? 'Turn and check-in reminders enabled' : 'You will not receive queue reminders'}</small></span><i /></button><div className="ql-notification-channel"><span><Phone size={14} />SMS & in-app notifications</span><StatusBadge status={notificationEnabled ? 'open' : 'paused'} label={notificationEnabled ? 'On' : 'Off'} size="sm" /></div></Card>
        <Card className="ql-cancel-card" padding="md"><div><XCircle size={18} /><span><strong>Can’t make it?</strong><small>Free up your place for someone else.</small></span></div><Button variant="danger" fullWidth disabled={isCancelled || isCompleted} onClick={() => setCancelOpen(true)}>Cancel token</Button></Card>
      </aside>
    </div>
    <Modal isOpen={cancelOpen} onClose={() => setCancelOpen(false)} title="Cancel this token?" subtitle={`Token ${primaryToken.tokenNumber} will be removed from the queue.`} size="sm"><div className="ql-modal-actions"><Button variant="secondary" onClick={() => setCancelOpen(false)}>Keep token</Button><Button variant="danger" onClick={confirmCancellation}>Cancel token</Button></div></Modal>
  </div>;
}

function ActivityIcon({ size }) {
  return <Users size={size} />;
}

function BriefcaseIcon() {
  return <MapPin size={16} />;
}
