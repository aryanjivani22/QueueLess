import React from 'react';
import {
  Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts';
import { Card } from '../components/ui';

const visitorChart = [
  { day: 'Mon', visitors: 128 }, { day: 'Tue', visitors: 176 },
  { day: 'Wed', visitors: 152 }, { day: 'Thu', visitors: 218 },
  { day: 'Fri', visitors: 194 }, { day: 'Sat', visitors: 246 }, { day: 'Sun', visitors: 171 },
];
const weeklyChart = [
  { day: 'Mon', tokens: 184 }, { day: 'Tue', tokens: 226 },
  { day: 'Wed', tokens: 198 }, { day: 'Thu', tokens: 272 },
  { day: 'Fri', tokens: 241 }, { day: 'Sat', tokens: 319 }, { day: 'Sun', tokens: 205 },
];
const pieColors = ['#2563eb', '#f59e0b', '#16a34a', '#cbd5e1'];

export function DailyCharts({ tokens }) {
  const statusData = [
    { name: 'Waiting', value: tokens.filter((token) => token.status === 'Waiting').length || 2 },
    { name: 'Serving', value: tokens.filter((token) => token.status === 'Serving').length || 1 },
    { name: 'Completed', value: tokens.filter((token) => token.status === 'Completed').length || 2 },
    { name: 'Cancelled', value: tokens.filter((token) => token.status === 'Cancelled').length || 1 },
  ];
  return <div className="ops-chart-grid">
    <Card title="Daily visitors" subtitle="Visitor check-ins, this week"><div className="ops-chart"><ResponsiveContainer width="100%" height="100%"><LineChart data={visitorChart} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}><CartesianGrid stroke="#eef2f7" vertical={false} /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} /><Tooltip /><Line type="monotone" dataKey="visitors" stroke="#2563eb" strokeWidth={3} dot={{ r: 3, fill: '#2563eb' }} activeDot={{ r: 5 }} /></LineChart></ResponsiveContainer></div></Card>
    <Card title="Token status" subtitle="Distribution of today’s bookings"><div className="ops-pie-layout"><div className="ops-pie"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={statusData} dataKey="value" innerRadius={56} outerRadius={78} paddingAngle={4}>{pieColors.map((color) => <Cell key={color} fill={color} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div><div className="ops-legend">{['Waiting', 'Serving', 'Completed', 'Cancelled'].map((label, index) => <span key={label}><i style={{ background: pieColors[index] }} />{label}</span>)}</div></div></Card>
  </div>;
}

export function TokenGenerationChart({ period }) {
  const data = period === 'Daily'
    ? [{ day: '8 AM', tokens: 18 }, { day: '10 AM', tokens: 44 }, { day: '12 PM', tokens: 32 }, { day: '2 PM', tokens: 51 }, { day: '4 PM', tokens: 27 }]
    : period === 'Monthly'
    ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((day, index) => ({ day, tokens: 148 + ((index * 37 + 29) % 120) }))
    : weeklyChart;
  const description = period === 'Daily'
    ? 'Tokens issued throughout the day'
    : period === 'Monthly'
    ? 'Tokens issued each month this year'
    : 'Tokens issued each day this week';
  return <Card title={`${period} token generation`} subtitle={description}><div className="ops-chart ops-chart--bar"><ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}><CartesianGrid stroke="#eef2f7" vertical={false} /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} /><Tooltip /><Bar dataKey="tokens" fill="#2563eb" radius={[5, 5, 0, 0]} barSize={24} /></BarChart></ResponsiveContainer></div></Card>;
}
