import React, { useState } from 'react';
import { BellRing, Ticket, Clock, CheckCircle2, Check } from 'lucide-react';
import { Card, Button, StatusBadge } from '../components/ui';
import './NotificationsPage.css';

const INITIAL_NOTIFICATIONS = [
  {
    id: 'n-1',
    title: 'Your turn is approaching at Counter 01',
    message: 'Token A-047 is 5 spots away at Retail Banking & Account Services.',
    time: '2 mins ago',
    type: 'waiting',
    unread: true,
    icon: BellRing,
  },
  {
    id: 'n-2',
    title: 'Now Serving Token F-206',
    message: 'Pharmacy Express Pickup is ready for you at MedCare Clinic Lobby — Counter 02.',
    time: '12 mins ago',
    type: 'serving',
    unread: true,
    icon: CheckCircle2,
  },
  {
    id: 'n-3',
    title: 'Digital Token A-047 Confirmed',
    message: 'Your queue booking was issued. Estimated wait time: ~18 mins.',
    time: '25 mins ago',
    type: 'open',
    unread: true,
    icon: Ticket,
  },
  {
    id: 'n-4',
    title: 'Visit Completed — Token D-064',
    message: 'Thank you for visiting Fiber & Mobile Support Lounge.',
    time: 'Yesterday',
    type: 'completed',
    unread: false,
    icon: Clock,
  },
];

export function NotificationsPage() {
  const [items, setItems] = useState(INITIAL_NOTIFICATIONS);

  const unreadCount = items.filter((n) => n.unread).length;

  const markAllRead = () => {
    setItems((prev) => prev.map((item) => ({ ...item, unread: false })));
  };

  return (
    <div className="ql-notifications-page ql-fade-in">
      <div className="ql-page-header">
        <div>
          <h1 className="ql-page-title">Notifications</h1>
          <p className="ql-page-subtitle">
            Real-time queue alerts, turn reminders, and booking confirmations.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          leftIcon={<Check size={15} />}
          disabled={unreadCount === 0}
          onClick={markAllRead}
        >
          Mark All as Read
        </Button>
      </div>

      <div className="ql-notifications-list">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Card
              key={item.id}
              hoverable
              className={`ql-notif-card ${item.unread ? 'ql-notif-card--unread' : ''}`}
            >
              <div className="ql-notif-card__row">
                <div className="ql-notif-card__icon">
                  <Icon size={18} />
                </div>
                <div className="ql-notif-card__body">
                  <div className="ql-notif-card__top">
                    <h3>{item.title}</h3>
                    <span className="ql-notif-card__time">{item.time}</span>
                  </div>
                  <p>{item.message}</p>
                </div>
                <div className="ql-notif-card__status">
                  <StatusBadge status={item.type} size="sm" pulse={item.unread} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
