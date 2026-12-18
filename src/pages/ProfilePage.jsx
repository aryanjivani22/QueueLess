import React, { useState } from 'react';
import { User, Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { Card, Input, Button, StatusBadge } from '../components/ui';
import './ProfilePage.css';

export function ProfilePage() {
  const [name, setName] = useState('Aarav Mehta');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [email, setEmail] = useState('aarav.mehta@example.com');
  const [city, setCity] = useState('Bengaluru, Karnataka');
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="ql-profile-page ql-fade-in">
      <div className="ql-page-header">
        <div>
          <h1 className="ql-page-title">Visitor Profile</h1>
          <p className="ql-page-subtitle">
            Manage your contact information for digital tokens and OTP alerts.
          </p>
        </div>
        <StatusBadge status="open" label="OTP Verified" />
      </div>

      <div className="ql-profile-grid">
        <Card className="ql-profile-summary" padding="lg">
          <div className="ql-profile-avatar">AM</div>
          <h2 className="ql-profile-name">{name}</h2>
          <p className="ql-profile-phone">{phone}</p>
          <div className="ql-profile-stats">
            <div>
              <span>Total Bookings</span>
              <strong>14</strong>
            </div>
            <div>
              <span>Time Saved</span>
              <strong>6.5 hrs</strong>
            </div>
          </div>
        </Card>

        <Card title="Account Details" subtitle="Frontend UI preview — changes stay local">
          <form className="ql-profile-form" onSubmit={handleSave}>
            <div className="ql-profile-form__row">
              <Input
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                leftIcon={<User size={16} />}
                required
              />
              <Input
                label="Verified Mobile"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                leftIcon={<Phone size={16} />}
                required
              />
            </div>

            <div className="ql-profile-form__row">
              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                leftIcon={<Mail size={16} />}
              />
              <Input
                label="Preferred Location"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                leftIcon={<MapPin size={16} />}
              />
            </div>

            <div className="ql-profile-form__footer">
              {saved ? (
                <span className="ql-profile-saved">
                  <CheckCircle2 size={15} /> Profile preview updated
                </span>
              ) : (
                <span />
              )}
              <Button type="submit">Save Changes</Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
