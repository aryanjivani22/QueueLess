import React, { useState } from 'react';
import { PhoneForwarded, PauseCircle, PlayCircle, Users } from 'lucide-react';
import { Card, StatusBadge, Button, LoadingIndicator } from '../components/ui';
import { DESK_QUEUE_ITEMS } from '../assets/mockData';
import './CounterDeskPage.css';

export function CounterDeskPage() {
  const [queue, setQueue] = useState(DESK_QUEUE_ITEMS);
  const [deskPaused, setDeskPaused] = useState(false);

  const currentServing = queue.find((item) => item.status === 'serving');
  const waitingList = queue.filter((item) => item.status === 'waiting');

  const handleCallNext = () => {
    if (waitingList.length === 0) return;

    setQueue((prev) => {
      const updated = prev.map((item) => {
        if (item.status === 'serving') {
          return { ...item, status: 'completed', wait: 'Done' };
        }
        return item;
      });
      const nextIndex = updated.findIndex((item) => item.status === 'waiting');
      if (nextIndex !== -1) {
        updated[nextIndex] = {
          ...updated[nextIndex],
          status: 'serving',
          wait: 'Serving (00m)',
        };
      }
      return updated;
    });
  };

  return (
    <div className="ql-desk-page ql-fade-in">
      <div className="ql-page-header">
        <div>
          <h1 className="ql-page-title">Counter Desk UI Preview</h1>
          <p className="ql-page-subtitle">
            Retail Banking & Account Services — Counter 01 (Frontend interactive preview)
          </p>
        </div>

        <div className="ql-desk-actions">
          <Button
            variant="secondary"
            size="sm"
            leftIcon={deskPaused ? <PlayCircle size={15} /> : <PauseCircle size={15} />}
            onClick={() => setDeskPaused((prev) => !prev)}
          >
            {deskPaused ? 'Resume Counter' : 'Pause Counter'}
          </Button>
          <Button
            size="sm"
            disabled={deskPaused || waitingList.length === 0}
            leftIcon={<PhoneForwarded size={15} />}
            onClick={handleCallNext}
          >
            Call Next Token
          </Button>
        </div>
      </div>

      <div className="ql-desk-grid">
        <Card
          title="Currently At Window"
          subtitle="Active visitor session"
          action={
            <StatusBadge
              status={deskPaused ? 'paused' : 'serving'}
              label={deskPaused ? 'Paused' : 'Serving'}
              pulse={!deskPaused}
            />
          }
        >
          {currentServing ? (
            <div className="ql-desk-serving">
              <div className="ql-desk-serving__token">{currentServing.tokenNumber}</div>
              <div className="ql-desk-serving__info">
                <h3>{currentServing.visitor}</h3>
                <p>{currentServing.service}</p>
                <span>{currentServing.wait}</span>
              </div>
            </div>
          ) : (
            <p className="ql-desk-empty">All tokens in this preview have been served.</p>
          )}
        </Card>

        <Card
          title="Queue Summary"
          subtitle="Live capacity & loading indicators"
          action={<Users size={18} color="#2563EB" />}
        >
          <div className="ql-desk-summary">
            <div>
              <span>Waiting Visitors</span>
              <strong>{waitingList.length}</strong>
            </div>
            <div>
              <span>Est. Clearance</span>
              <strong>{waitingList.length * 4} mins</strong>
            </div>
          </div>
          <div className="ql-desk-loader-row">
            <LoadingIndicator size="sm" label="Queue board synced (preview)" />
          </div>
        </Card>
      </div>

      <Card
        className="ql-desk-table-card"
        title="Upcoming Digital Tokens"
        subtitle="Visitors waiting remotely for Counter 01"
      >
        <div className="ql-desk-table-wrap">
          <table className="ql-desk-table">
            <thead>
              <tr>
                <th>Token</th>
                <th>Visitor</th>
                <th>Service Type</th>
                <th>Est. Wait</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {queue.map((row) => (
                <tr key={row.tokenNumber}>
                  <td className="ql-desk-table__token">{row.tokenNumber}</td>
                  <td>{row.visitor}</td>
                  <td>{row.service}</td>
                  <td>{row.wait}</td>
                  <td>
                    <StatusBadge
                      status={row.status}
                      pulse={row.status === 'serving'}
                      size="sm"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
