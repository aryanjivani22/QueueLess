import React, { useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import {
  Check, CheckCheck, Clock3, Headphones, PhoneForwarded, RotateCcw, Search,
  SkipForward, Users,
} from 'lucide-react';
import { Button, Card, Modal, StatusBadge } from '../components/ui';
import './StaffPages.css';

function StaffHeading({ title, subtitle, action }) {
  return <div className="staff-heading"><div><span className="ops-eyebrow">COUNTER 01 · DOWNTOWN FINANCIAL HUB</span><h1>{title}</h1><p>{subtitle}</p></div>{action}</div>;
}

function QueueTable({ rows, onRecall }) {
  return <div className="ops-table-wrap"><table className="ops-table staff-table"><thead><tr><th>Token</th><th>Visitor</th><th>Service type</th><th>Booking time</th><th>Waiting duration</th><th>Status</th><th>Action</th></tr></thead><tbody>{rows.length ? rows.map((row) => <tr key={row.tokenNumber}><td><strong className="ops-token">{row.tokenNumber}</strong></td><td>{row.visitor}</td><td>{row.service}</td><td>{row.booked}</td><td>{row.wait}</td><td><StatusBadge size="sm" status={row.status} /></td><td>{row.status === 'serving' ? <button className="ops-text-button" onClick={() => onRecall(row)}>Recall</button> : <span className="staff-table-muted">{row.status === 'waiting' ? 'In line' : '—'}</span>}</td></tr>) : <tr><td className="ops-empty-cell" colSpan="7">No tokens in this view.</td></tr>}</tbody></table></div>;
}

export function StaffPages({ queue, setQueue }) {
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const globalQuery = searchParams.get('q') || '';
  const [localQuery, setLocalQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [confirm, setConfirm] = useState(null);
  const [notice, setNotice] = useState('');
  const [counterStatus, setCounterStatus] = useState('Available');
  const current = queue.find((item) => item.status === 'serving');
  const waiting = queue.filter((item) => item.status === 'waiting');
  const completed = queue.filter((item) => item.status === 'completed');
  const query = `${globalQuery} ${localQuery}`.trim().toLowerCase();
  const filtered = useMemo(() => queue.filter((row) => `${row.tokenNumber} ${row.visitor} ${row.service} ${row.status}`.toLowerCase().includes(query) && (filter === 'all' || row.status === filter)), [queue, query, filter]);

  const transition = (action) => {
    if (action === 'recall') {
      setNotice(`Recall sent for ${current?.tokenNumber}.`);
      window.setTimeout(() => setNotice(''), 2600);
      return;
    }
    const messages = {
      next: ['Call the next token?', `Finish ${current?.tokenNumber || 'the current token'} and call the next visitor.`],
      complete: ['Mark this token completed?', 'This visitor will be added to today’s completed history.'],
      skip: ['Skip this token?', 'The visitor will be marked skipped and the next waiting token will be called.'],
    };
    setConfirm({ title: messages[action][0], message: messages[action][1], action });
  };
  const applyAction = (action) => {
    setQueue((items) => {
      const updated = items.map((item) => {
        if (item.status !== 'serving') return item;
        if (action === 'skip') return { ...item, status: 'skipped', wait: 'Skipped' };
        return { ...item, status: 'completed', wait: 'Completed' };
      });
      if (action !== 'complete') {
        const nextIndex = updated.findIndex((item) => item.status === 'waiting');
        if (nextIndex >= 0) updated[nextIndex] = { ...updated[nextIndex], status: 'serving', wait: 'Serving now' };
      }
      return updated;
    });
    setNotice(action === 'next' ? 'Next visitor called.' : action === 'skip' ? 'Token skipped and next visitor called.' : 'Token marked as completed.');
    window.setTimeout(() => setNotice(''), 2600);
  };

  if (pathname === '/staff/queue') return <div className="staff-page"><StaffHeading title="Live queue" subtitle="Search and manage the visitors assigned to your counter." action={<Button variant="secondary" leftIcon={<CheckCheck size={16} />} onClick={() => setFilter(filter === 'completed' ? 'all' : 'completed')}>{filter === 'completed' ? 'Show all tokens' : 'Completed history'}</Button>} />
    <Card className="staff-queue-card" padding="sm"><div className="staff-toolbar"><div className="ops-inline-search"><Search size={16} /><input placeholder="Search queue..." value={localQuery} onChange={(e) => setLocalQuery(e.target.value)} /></div><div className="staff-filters">{[['all', 'All'], ['waiting', 'Waiting'], ['serving', 'Serving'], ['completed', 'Completed'], ['skipped', 'Skipped']].map(([value, label]) => <button key={value} className={filter === value ? 'is-selected' : ''} onClick={() => setFilter(value)}>{label}</button>)}</div><span>{filtered.length} tokens</span></div><QueueTable rows={filtered} onRecall={() => transition('recall')} /></Card>
    <div className="staff-counter-strip"><span className={`staff-counter-dot staff-counter-dot--${counterStatus.toLowerCase()}`} /><div><strong>Counter 01 is {counterStatus.toLowerCase()}</strong><small>Visitors can currently join this queue.</small></div><button onClick={() => setCounterStatus(counterStatus === 'Available' ? 'Paused' : 'Available')}>{counterStatus === 'Available' ? 'Pause counter' : 'Resume counter'}</button></div><StaffConfirm confirm={confirm} onCancel={() => setConfirm(null)} onConfirm={() => { applyAction(confirm.action); setConfirm(null); }} /></div>;

  const metrics = [
    { label: 'Currently serving', value: current?.tokenNumber || '—', icon: Headphones, tone: 'blue' },
    { label: 'Next token', value: waiting[0]?.tokenNumber || '—', icon: PhoneForwarded, tone: 'violet' },
    { label: 'Waiting tokens', value: waiting.length, icon: Users, tone: 'amber' },
    { label: 'Completed today', value: completed.length, icon: Check, tone: 'green' },
  ];
  return <div className="staff-page"><StaffHeading title="Good morning, Priya" subtitle="Your counter is ready. Here’s the current queue at a glance." action={<div className="staff-status-toggle"><span className={`staff-counter-dot staff-counter-dot--${counterStatus.toLowerCase()}`} />Counter {counterStatus}<button onClick={() => setCounterStatus(counterStatus === 'Available' ? 'Paused' : 'Available')}>{counterStatus === 'Available' ? 'Pause' : 'Resume'}</button></div>} />
    <section className="staff-metrics">{metrics.map(({ label, value, icon: Icon, tone }) => <Card className="ops-metric" key={label} padding="md"><div className="ops-metric-top"><span className={`ops-metric-icon ops-metric-icon--${tone}`}><Icon size={18} /></span>{label === 'Waiting tokens' && <span className="staff-live-label">LIVE</span>}</div><strong>{value}</strong><span>{label}</span></Card>)}</section>
    <div className="staff-main-grid"><Card className="staff-current-card" title="Currently serving" subtitle="Visitor at the service window" action={<StatusBadge status={counterStatus === 'Available' ? 'serving' : 'paused'} label={counterStatus === 'Available' ? 'Counter active' : 'Counter paused'} pulse={counterStatus === 'Available'} />}>
      {current ? <div className="staff-current-token"><div className="staff-token-block"><span>NOW SERVING</span><strong>{current.tokenNumber}</strong></div><div className="staff-current-details"><h2>{current.visitor}</h2><p>{current.service}</p><span><Clock3 size={15} /> {current.wait === 'Serving now' ? 'In service now' : current.wait}</span><small>Counter 01 · Downtown Financial Hub</small></div></div> : <div className="staff-no-current"><CheckCheck size={25} /><strong>No active visitor</strong><span>Call the next token when you are ready.</span></div>}
      <div className="staff-action-row"><Button leftIcon={<PhoneForwarded size={16} />} disabled={!waiting.length || counterStatus !== 'Available'} onClick={() => transition('next')}>Call next token</Button><Button variant="secondary" leftIcon={<RotateCcw size={16} />} disabled={!current} onClick={() => transition('recall')}>Recall token</Button><Button variant="outline" leftIcon={<Check size={16} />} disabled={!current} onClick={() => transition('complete')}>Mark completed</Button><Button variant="danger" leftIcon={<SkipForward size={16} />} disabled={!current} onClick={() => transition('skip')}>Mark skipped</Button></div>
    </Card>
    <Card title="Up next" subtitle="Visitors waiting for Counter 01" className="staff-up-next"><div className="staff-next-list">{waiting.slice(0, 4).map((item, index) => <div key={item.tokenNumber}><span className="staff-next-position">{String(index + 1).padStart(2, '0')}</span><span className="staff-next-token">{item.tokenNumber}</span><span className="staff-next-name">{item.visitor}</span><small>{item.wait}</small></div>)}</div>{!waiting.length && <div className="ops-empty-state">No visitors waiting right now.</div>}</Card></div>
    <Card className="staff-queue-card staff-recent-card" title="Queue overview" subtitle="Latest tokens assigned to your counter" action={<Link className="ops-text-button" to="/staff/queue">View full queue</Link>}><QueueTable rows={queue.slice(0, 5)} onRecall={() => transition('recall')} /></Card>
    {notice && <div role="status" className="staff-toast"><Check size={16} />{notice}</div>}<StaffConfirm confirm={confirm} onCancel={() => setConfirm(null)} onConfirm={() => { applyAction(confirm.action); setConfirm(null); }} /></div>;
}

function StaffConfirm({ confirm, onCancel, onConfirm }) {
  return <Modal isOpen={Boolean(confirm)} onClose={onCancel} title={confirm?.title} subtitle={confirm?.message} size="sm"><div className="ops-modal-actions"><Button variant="secondary" onClick={onCancel}>Go back</Button><Button onClick={onConfirm}>Confirm action</Button></div></Modal>;
}
