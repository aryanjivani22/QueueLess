import React, { lazy, Suspense, useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import {
  Activity, ArrowDownToLine, ArrowUpRight, BadgeCheck, Bell, BriefcaseBusiness,
  Check, Clock3, Filter, Plus, Search, Settings, Ticket, Users,
} from 'lucide-react';
import { Button, Card, Modal, StatusBadge } from '../components/ui';
import './AdminPages.css';

const DailyCharts = lazy(() => import('./AnalyticsCharts').then((module) => ({ default: module.DailyCharts })));
const TokenGenerationChart = lazy(() => import('./AnalyticsCharts').then((module) => ({ default: module.TokenGenerationChart })));
const initialSettings = { name: 'Alex Morgan', email: 'alex.morgan@queueless.app', timezone: 'Asia/Kolkata', emailAlerts: true, queueAlerts: true, weeklyDigest: false };

function PageTitle({ eyebrow = 'OPERATIONS', title, subtitle, action }) {
  return <div className="ops-page-heading"><div><span className="ops-eyebrow">{eyebrow}</span><h1>{title}</h1><p>{subtitle}</p></div>{action}</div>;
}

function DataTable({ columns, rows, empty = 'No records match your search.' }) {
  return <div className="ops-table-wrap"><table className="ops-table"><thead><tr>{columns.map((column) => <th key={column}>{column}</th>)}</tr></thead><tbody>{rows.length ? rows : <tr><td className="ops-empty-cell" colSpan={columns.length}>{empty}</td></tr>}</tbody></table></div>;
}

function RecordModal({ open, onClose, title, initial = {}, fields, onSave }) {
  const [error, setError] = useState('');
  const handleSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const record = Object.fromEntries(form.entries());
    if (fields.some((field) => field.required && !String(record[field.name] || '').trim())) {
      setError('Complete all required fields before saving.');
      return;
    }
    onSave(record);
    setError('');
    onClose();
  };
  return <Modal isOpen={open} onClose={onClose} title={title} subtitle="Changes are saved to this local demo." size="md">
    <form className="ops-form" onSubmit={handleSubmit}>
      {fields.map((field) => <label key={field.name}>{field.label}{field.options ? <select name={field.name} defaultValue={initial[field.name] || field.options[0]} required={field.required}>{field.options.map((option) => <option key={option}>{option}</option>)}</select> : <input name={field.name} type={field.type || 'text'} defaultValue={initial[field.name] || ''} min={field.type === 'number' ? 1 : undefined} required={field.required} placeholder={field.placeholder || ''} />}</label>)}
      {error && <p className="ops-form-error" role="alert">{error}</p>}
      <div className="ops-modal-actions"><Button type="button" variant="secondary" onClick={onClose}>Cancel</Button><Button type="submit">Save changes</Button></div>
    </form>
  </Modal>;
}

function ConfirmModal({ item, onClose }) {
  return <Modal isOpen={Boolean(item)} onClose={onClose} title={item?.title || ''} subtitle={item?.message || ''} size="sm">
    <div className="ops-modal-actions"><Button variant="secondary" onClick={onClose}>Keep it</Button><Button variant="danger" onClick={() => { item?.onConfirm(); onClose(); }}>Confirm</Button></div>
  </Modal>;
}

function MetricCard({ label, value, delta, icon: Icon, tone }) {
  return <Card className="ops-metric" padding="md"><div className="ops-metric-top"><span className={`ops-metric-icon ops-metric-icon--${tone}`}><Icon size={18} /></span><span className="ops-metric-delta"><ArrowUpRight size={13} />{delta}</span></div><strong>{value}</strong><span>{label}</span></Card>;
}

export function AdminPages({ services, setServices, counters, setCounters, tokens, setTokens }) {
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const globalQuery = searchParams.get('q') || '';
  const [localQuery, setLocalQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All status');
  const [modal, setModal] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [details, setDetails] = useState(null);
  const [settings, setSettings] = useState(initialSettings);
  const [saved, setSaved] = useState(false);
  const [reportPeriod, setReportPeriod] = useState('Weekly');
  const query = `${globalQuery} ${localQuery}`.trim().toLowerCase();
  const matches = (value) => String(value || '').toLowerCase().includes(query);
  const activeTokens = tokens.filter((token) => ['Waiting', 'Serving'].includes(token.status));
  const titleByPath = {
    '/admin/services': ['Manage Services', 'Create and maintain the services available to visitors.'],
    '/admin/counters': ['Manage Counters', 'Assign staff and monitor service desk availability.'],
    '/admin/tokens': ['Manage Tokens', 'Review bookings, update statuses, and help visitors.'],
    '/admin/live-queue': ['Live Queue', 'Monitor active queues across all service counters.'],
    '/admin/visitors': ['Visitors', 'Find visitor records and review their service history.'],
    '/admin/reports': ['Reports & Analytics', 'Explore service demand and operational performance.'],
    '/admin/settings': ['Settings', 'Manage your administrator profile and workspace preferences.'],
  };
  const [pageTitle, pageSubtitle] = titleByPath[pathname] || ['Dashboard', 'Here is what is happening across your service centers today.'];

  const openNew = (type, record) => setModal({ type, record });
  const saveService = (record) => setServices((items) => modal.record ? items.map((item) => item.id === modal.record.id ? { ...item, ...record, duration: Number(record.duration) } : item) : [{ ...record, id: `svc-${Date.now()}`, duration: Number(record.duration) }, ...items]);
  const saveCounter = (record) => setCounters((items) => modal.record ? items.map((item) => item.id === modal.record.id ? { ...item, ...record } : item) : [{ ...record, id: `ctr-${Date.now()}`, serving: '—' }, ...items]);
  const cancelToken = (token) => setConfirm({ title: `Cancel token ${token.token}?`, message: 'This will mark the booking as cancelled in the demo.', onConfirm: () => setTokens((items) => items.map((item) => item.id === token.id ? { ...item, status: 'Cancelled' } : item)) });
  const updateToken = (token, status) => setTokens((items) => items.map((item) => item.id === token.id ? { ...item, status } : item));

  const filteredTokens = useMemo(() => tokens.filter((token) => matches(`${token.token} ${token.visitor} ${token.service} ${token.counter}`) && (statusFilter === 'All status' || token.status === statusFilter)), [tokens, statusFilter, query]);
  const filteredServices = services.filter((item) => matches(`${item.name} ${item.category} ${item.status}`));
  const filteredCounters = counters.filter((item) => matches(`${item.name} ${item.staff} ${item.status} ${item.serving}`));

  const chartContent = <Suspense fallback={<div className="ops-chart-placeholder" role="status">Loading analytics…</div>}><DailyCharts tokens={tokens} /></Suspense>;
  const weeklyChartContent = <Suspense fallback={<div className="ops-chart-placeholder" role="status">Loading analytics…</div>}><TokenGenerationChart period={reportPeriod} /></Suspense>;

  if (pathname === '/admin/services') return <div className="ops-page"><PageTitle title={pageTitle} subtitle={pageSubtitle} action={<Button leftIcon={<Plus size={16} />} onClick={() => openNew('service')}>Add service</Button>} />
    <Card className="ops-list-card" padding="sm"><div className="ops-list-toolbar"><div className="ops-inline-search"><Search size={16} /><input placeholder="Search services..." value={localQuery} onChange={(e) => setLocalQuery(e.target.value)} /></div><span>{filteredServices.length} services</span></div><DataTable columns={['Service', 'Category', 'Avg. duration', 'Status', 'Actions']} rows={filteredServices.map((service) => <tr key={service.id}><td><strong>{service.name}</strong></td><td>{service.category}</td><td>{service.duration} min</td><td><StatusBadge status={service.status === 'Active' ? 'open' : 'paused'} label={service.status} size="sm" /></td><td><div className="ops-row-actions"><button onClick={() => openNew('service', service)}>Edit</button><button className="is-danger" onClick={() => setConfirm({ title: `Delete ${service.name}?`, message: 'This service will be removed from the local demo.', onConfirm: () => setServices((items) => items.filter((item) => item.id !== service.id)) })}>Delete</button></div></td></tr>)}/></Card>
    <RecordModal open={modal?.type === 'service'} onClose={() => setModal(null)} title={modal?.record ? 'Edit service' : 'Add service'} initial={modal?.record} fields={[{ name: 'name', label: 'Service name', required: true }, { name: 'category', label: 'Category', required: true }, { name: 'duration', label: 'Average duration (minutes)', type: 'number', required: true }, { name: 'status', label: 'Status', options: ['Active', 'Paused'], required: true }]} onSave={saveService} /><ConfirmModal item={confirm} onClose={() => setConfirm(null)} /></div>;

  if (pathname === '/admin/counters') return <div className="ops-page"><PageTitle title={pageTitle} subtitle={pageSubtitle} action={<Button leftIcon={<Plus size={16} />} onClick={() => openNew('counter')}>Add counter</Button>} />
    <div className="ops-counter-grid">{filteredCounters.map((counter) => <Card key={counter.id} className="ops-counter-card"><div className="ops-counter-head"><span className="ops-counter-symbol"><BriefcaseBusiness size={18} /></span><StatusBadge status={counter.status === 'Available' ? 'open' : counter.status === 'Busy' ? 'serving' : 'paused'} label={counter.status} size="sm" /></div><h3>{counter.name}</h3><p>Assigned staff · <strong>{counter.staff}</strong></p><div className="ops-serving-token"><span>Currently serving</span><strong>{counter.serving}</strong></div><div className="ops-row-actions"><button onClick={() => openNew('counter', counter)}>Edit / assign staff</button><button className="is-danger" onClick={() => setConfirm({ title: `Delete ${counter.name}?`, message: 'This counter will be removed from the demo.', onConfirm: () => setCounters((items) => items.filter((item) => item.id !== counter.id)) })}>Delete</button></div></Card>)}</div>
    {!filteredCounters.length && <div className="ops-empty-state">No counters found.</div>}
    <RecordModal open={modal?.type === 'counter'} onClose={() => setModal(null)} title={modal?.record ? 'Edit counter' : 'Add counter'} initial={modal?.record} fields={[{ name: 'name', label: 'Counter number', required: true }, { name: 'staff', label: 'Assigned staff', required: true }, { name: 'status', label: 'Availability', options: ['Available', 'Busy', 'Offline'], required: true }]} onSave={saveCounter} /><ConfirmModal item={confirm} onClose={() => setConfirm(null)} /></div>;

  if (pathname === '/admin/tokens' || pathname === '/admin/live-queue') {
    const visibleTokens = pathname === '/admin/live-queue' ? filteredTokens.filter((t) => ['Waiting', 'Serving'].includes(t.status)) : filteredTokens;
    return <div className="ops-page"><PageTitle title={pageTitle} subtitle={pageSubtitle} action={<Button variant="secondary" leftIcon={<ArrowDownToLine size={16} />} onClick={() => setLocalQuery('')}>Clear filters</Button>} />
      <Card className="ops-list-card" padding="sm"><div className="ops-list-toolbar"><div className="ops-inline-search"><Search size={16} /><input placeholder="Search token, visitor, service..." value={localQuery} onChange={(e) => setLocalQuery(e.target.value)} /></div><label className="ops-filter"><Filter size={15} /><select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}><option>All status</option>{['Waiting', 'Serving', 'Completed', 'Cancelled'].map((status) => <option key={status}>{status}</option>)}</select></label><span>{visibleTokens.length} records</span></div><DataTable columns={['Token', 'Visitor', 'Service', 'Counter', 'Booking time', 'Status', 'Action']} rows={visibleTokens.map((token) => <tr key={token.id}><td><strong className="ops-token">{token.token}</strong></td><td>{token.visitor}</td><td>{token.service}</td><td>{token.counter}</td><td>{token.time}</td><td><StatusBadge size="sm" status={token.status.toLowerCase()} /></td><td><div className="ops-row-actions"><button onClick={() => setDetails(token)}>Details</button>{!['Cancelled', 'Completed'].includes(token.status) && <button className="is-danger" onClick={() => cancelToken(token)}>Cancel</button>}</div></td></tr>)}/></Card>
      <Modal isOpen={Boolean(details)} onClose={() => setDetails(null)} title={`Token ${details?.token || ''}`} subtitle="Booking details"><div className="ops-detail-grid">{[['Visitor', details?.visitor], ['Phone', details?.phone], ['Service', details?.service], ['Counter', details?.counter], ['Booking time', details?.time], ['Status', details?.status]].map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div></Modal><ConfirmModal item={confirm} onClose={() => setConfirm(null)} /></div>;
  }

  if (pathname === '/admin/visitors') {
    const visitors = Array.from(new Map(tokens.map((token) => [token.visitor, { name: token.visitor, phone: token.phone, tokens: tokens.filter((item) => item.visitor === token.visitor) }])).values()).filter((visitor) => matches(`${visitor.name} ${visitor.phone}`));
    return <div className="ops-page"><PageTitle title={pageTitle} subtitle={pageSubtitle} /><Card className="ops-list-card" padding="sm"><div className="ops-list-toolbar"><div className="ops-inline-search"><Search size={16} /><input placeholder="Search visitors..." value={localQuery} onChange={(e) => setLocalQuery(e.target.value)} /></div><span>{visitors.length} visitors</span></div><DataTable columns={['Visitor', 'Phone', 'Total bookings', 'Latest token', 'Action']} rows={visitors.map((visitor) => <tr key={visitor.name}><td><strong>{visitor.name}</strong></td><td>{visitor.phone}</td><td>{visitor.tokens.length}</td><td className="ops-token">{visitor.tokens[0]?.token}</td><td><button className="ops-text-button" onClick={() => setDetails(visitor)}>View details</button></td></tr>)}/></Card><Modal isOpen={Boolean(details?.tokens)} onClose={() => setDetails(null)} title={details?.name || ''} subtitle={`Visitor profile · ${details?.phone || ''}`}><div className="ops-visitor-history">{(details?.tokens || []).map((token) => <div key={token.id}><strong>{token.token}</strong><span>{token.service}</span><StatusBadge size="sm" status={token.status.toLowerCase()} /></div>)}</div></Modal></div>;
  }

  if (pathname === '/admin/reports') return <div className="ops-page"><PageTitle title={pageTitle} subtitle={pageSubtitle} action={<Button leftIcon={<ArrowDownToLine size={16} />} onClick={() => { const csv = ['Token,Visitor,Service,Counter,Time,Status', ...tokens.map((t) => [t.token, t.visitor, t.service, t.counter, t.time, t.status].map((v) => `"${String(v).replaceAll('"', '""')}"`).join(','))].join('\n'); const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); const link = document.createElement('a'); link.href = url; link.download = 'queueless-token-report.csv'; link.click(); URL.revokeObjectURL(url); }}>Download report</Button>} />
    <div className="ops-report-tabs">{['Daily', 'Weekly', 'Monthly'].map((period) => <button key={period} className={reportPeriod === period ? 'is-selected' : ''} onClick={() => setReportPeriod(period)}>{period} report</button>)}</div>{chartContent}{weeklyChartContent}<div className="ops-report-summary"><span><strong>{tokens.length}</strong> Total tokens</span><span><strong>{tokens.filter((t) => t.status === 'Completed').length}</strong> Completed</span><span><strong>{activeTokens.length}</strong> In progress</span></div></div>;

  if (pathname === '/admin/settings') return <div className="ops-page"><PageTitle title={pageTitle} subtitle={pageSubtitle} />
    <Card title="Administrator profile" subtitle="Your account details and regional preferences"><form className="ops-settings-form" onSubmit={(event) => { event.preventDefault(); setSaved(true); window.setTimeout(() => setSaved(false), 2500); }}><div className="ops-settings-grid"><label>Full name<input value={settings.name} onChange={(e) => setSettings({ ...settings, name: e.target.value })} required /></label><label>Email address<input type="email" value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })} required /></label><label>Timezone<select value={settings.timezone} onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}><option>Asia/Kolkata</option><option>America/New_York</option><option>Europe/London</option></select></label></div><div className="ops-settings-section"><h3>Notification preferences</h3>{[['emailAlerts', 'Email alerts', 'Receive important operational updates by email.'], ['queueAlerts', 'Queue alerts', 'Get notified when a queue requires attention.'], ['weeklyDigest', 'Weekly digest', 'Receive a weekly performance summary.']].map(([key, label, description]) => <label className="ops-toggle-row" key={key}><span><strong>{label}</strong><small>{description}</small></span><input type="checkbox" checked={settings[key]} onChange={(e) => setSettings({ ...settings, [key]: e.target.checked })} /></label>)}</div><div className="ops-save-row">{saved && <span><Check size={16} /> Settings saved</span>}<Button type="submit" leftIcon={<Settings size={15} />}>Save settings</Button></div></form></Card></div>;

  const statCards = [
    { label: 'Total visitors', value: '1,284', delta: '+12.8%', icon: Users, tone: 'blue' },
    { label: 'Active tokens', value: activeTokens.length.toString().padStart(2, '0'), delta: '+8.2%', icon: Ticket, tone: 'violet' },
    { label: 'Waiting tokens', value: tokens.filter((t) => t.status === 'Waiting').length.toString().padStart(2, '0'), delta: 'Live', icon: Clock3, tone: 'amber' },
    { label: 'Completed tokens', value: tokens.filter((t) => t.status === 'Completed').length.toString().padStart(2, '0'), delta: '+18.4%', icon: BadgeCheck, tone: 'green' },
    { label: 'Available counters', value: counters.filter((c) => c.status === 'Available').length.toString().padStart(2, '0'), delta: `of ${counters.length}`, icon: Activity, tone: 'blue' },
  ];
  return <div className="ops-page"><PageTitle eyebrow="FRIDAY, DECEMBER 18, 2026" title="Good morning, Alex" subtitle={pageSubtitle} action={<Button variant="secondary" leftIcon={<ArrowDownToLine size={16} />} onClick={() => window.print()}>Export overview</Button>} />
    <section className="ops-metric-grid">{statCards.map((item) => <MetricCard key={item.label} {...item} />)}</section>{chartContent}{weeklyChartContent}
    <div className="ops-dashboard-bottom"><Card title="Recent bookings" subtitle="Latest visitor activity" action={<Link className="ops-text-button" to="/admin/tokens">View all</Link>}><DataTable columns={['Token', 'Visitor', 'Service', 'Booking time', 'Status']} rows={tokens.slice(0, 5).map((token) => <tr key={token.id}><td><strong className="ops-token">{token.token}</strong></td><td>{token.visitor}</td><td>{token.service}</td><td>{token.time}</td><td><StatusBadge status={token.status.toLowerCase()} size="sm" /></td></tr>)}/></Card>
    <Card title="Counter availability" subtitle={`${counters.filter((c) => c.status === 'Available').length} counters available`}><div className="ops-availability">{counters.slice(0, 4).map((counter) => <div key={counter.id}><span className="ops-availability-dot" data-status={counter.status} /><span><strong>{counter.name}</strong><small>{counter.staff} · {counter.serving === '—' ? 'No active token' : counter.serving}</small></span><StatusBadge size="sm" status={counter.status === 'Available' ? 'open' : counter.status === 'Busy' ? 'serving' : 'paused'} label={counter.status} /></div>)}</div></Card></div>
    <div className="ops-dashboard-spacer"><Bell size={16} /><span>Queue updates are simulated with local sample data.</span><button onClick={() => setStatusFilter('All status')}>Dismiss</button></div>
  </div>;
}
