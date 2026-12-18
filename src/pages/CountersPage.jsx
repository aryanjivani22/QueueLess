import React, { useState, useMemo, useEffect } from 'react';
import {
  Building2,
  Search,
  RefreshCw,
  Clock,
  Users,
  CheckCircle2,
  Ticket,
  MapPin,
} from 'lucide-react';
import {
  Input,
  Button,
  Card,
  StatusBadge,
  LoadingIndicator,
} from '../components/ui';
import { TokenConfirmationCard } from '../components/queue/TokenConfirmationCard';
import {
  ORGANIZATIONS,
  SERVICE_COUNTERS,
  SERVICE_CATEGORIES,
} from '../assets/mockData';
import './CountersPage.css';

function formatBookingDateTime() {
  const now = new Date();
  return now.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function CountersPage({ onBookToken }) {
  const [selectedOrg, setSelectedOrg] = useState('All Service Centers');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCounterId, setSelectedCounterId] = useState(SERVICE_COUNTERS[0].id);
  const [priority, setPriority] = useState('Standard');
  const [purpose, setPurpose] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [confirmedToken, setConfirmedToken] = useState(null);

  const filteredCounters = useMemo(() => {
    return SERVICE_COUNTERS.filter((counter) => {
      const matchesOrg =
        selectedOrg === 'All Service Centers' ||
        counter.organization === selectedOrg;
      const matchesCategory =
        activeCategory === 'All' || counter.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        counter.name.toLowerCase().includes(q) ||
        counter.organization.toLowerCase().includes(q) ||
        counter.counterNumber.toLowerCase().includes(q);
      return matchesOrg && matchesCategory && matchesSearch;
    });
  }, [selectedOrg, activeCategory, searchQuery]);

  const activeCounter = useMemo(() => {
    return (
      filteredCounters.find((c) => c.id === selectedCounterId) ||
      filteredCounters[0] ||
      null
    );
  }, [filteredCounters, selectedCounterId]);

  useEffect(() => {
    if (
      filteredCounters.length > 0 &&
      !filteredCounters.some((c) => c.id === selectedCounterId)
    ) {
      setSelectedCounterId(filteredCounters[0].id);
    }
  }, [filteredCounters, selectedCounterId]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 650);
  };

  const handleGenerateToken = (e) => {
    e.preventDefault();
    if (!activeCounter || activeCounter.status === 'paused') return;

    setIsGenerating(true);
    setTimeout(() => {
      const waitMins =
        (activeCounter.waitingCount + 1) * activeCounter.avgWaitMinutes;
      const formattedDateTime = formatBookingDateTime();

      const newToken = {
        id: `tok-${Date.now()}`,
        tokenNumber: activeCounter.nextToken,
        counterId: activeCounter.id,
        counterNumber: activeCounter.counterNumber,
        organization: activeCounter.organization,
        counterName: activeCounter.name,
        location: activeCounter.location,
        category: activeCounter.category,
        visitorName: 'Aarav Mehta',
        phone: '+91 98765 43210',
        purpose: purpose.trim() || 'General Counter Service',
        status: 'waiting',
        nowServing: activeCounter.nowServing,
        positionInQueue: activeCounter.waitingCount + 1,
        estimatedWaitMins: waitMins,
        bookedAt: 'Just now',
        bookedDateTime: formattedDateTime,
        priority,
      };

      setIsGenerating(false);
      setConfirmedToken(newToken);
      if (onBookToken) {
        onBookToken(newToken);
      }
    }, 450);
  };

  return (
    <div className="ql-booking-page ql-fade-in">
      <div className="ql-page-header">
        <div>
          <h1 className="ql-page-title">Book Digital Token</h1>
          <p className="ql-page-subtitle">
            Select your service center, category, and counter to generate an instant
            queue pass.
          </p>
        </div>

        {!confirmedToken && (
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<RefreshCw size={15} />}
            loading={isRefreshing}
            onClick={handleRefresh}
          >
            Refresh Wait Times
          </Button>
        )}
      </div>

      {confirmedToken ? (
        <TokenConfirmationCard
          token={confirmedToken}
          onBookAnother={() => {
            setConfirmedToken(null);
            setPurpose('');
          }}
        />
      ) : (
        <div className="ql-booking-layout">
          {/* Left Column: Organization, Category, Available Services & Counters */}
          <div className="ql-booking-main">
            <Card className="ql-booking-filters" padding="md">
              <div className="ql-booking-filters__grid">
                <Input
                  label="Select Organization / Service Center"
                  as="select"
                  value={selectedOrg}
                  onChange={(e) => setSelectedOrg(e.target.value)}
                  leftIcon={<Building2 size={16} />}
                >
                  {ORGANIZATIONS.map((org) => (
                    <option key={org} value={org}>
                      {org}
                    </option>
                  ))}
                </Input>

                <Input
                  label="Search Service or Counter"
                  placeholder="e.g. Banking, Counter 01, Pharmacy..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  leftIcon={<Search size={16} />}
                />
              </div>

              <div className="ql-booking-categories">
                <span className="ql-booking-categories__label">
                  Select Service Category
                </span>
                <div
                  className="ql-category-pills"
                  role="tablist"
                  aria-label="Service categories"
                >
                  {SERVICE_CATEGORIES.map((category) => (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={activeCategory === category}
                      className={`ql-category-pill ${
                        activeCategory === category ? 'ql-category-pill--active' : ''
                      }`}
                      onClick={() => setActiveCategory(category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </Card>

            <div className="ql-booking-list-head">
              <h2>Available Services & Counters</h2>
              <span>{filteredCounters.length} counters found</span>
            </div>

            {isRefreshing ? (
              <div className="ql-grid-2">
                {[1, 2, 3, 4].map((item) => (
                  <Card key={item} padding="lg">
                    <LoadingIndicator variant="skeleton" label="Refreshing counters" />
                  </Card>
                ))}
              </div>
            ) : filteredCounters.length > 0 ? (
              <div className="ql-grid-2">
                {filteredCounters.map((counter) => {
                  const isSelected = activeCounter?.id === counter.id;
                  const isPaused = counter.status === 'paused';
                  return (
                    <button
                      key={counter.id}
                      type="button"
                      className={`ql-service-select-card ${
                        isSelected ? 'ql-service-select-card--selected' : ''
                      } ${isPaused ? 'ql-service-select-card--paused' : ''}`}
                      onClick={() => setSelectedCounterId(counter.id)}
                    >
                      <div className="ql-service-select-card__top">
                        <span className="ql-service-select-card__counter-tag">
                          {counter.counterNumber} · {counter.category}
                        </span>
                        <StatusBadge
                          status={counter.status}
                          pulse={counter.status === 'open'}
                          size="sm"
                        />
                      </div>

                      <h3 className="ql-service-select-card__title">
                        {counter.name}
                      </h3>

                      <p className="ql-service-select-card__org">
                        <MapPin size={13} />
                        <span>{counter.organization}</span>
                      </p>

                      <p className="ql-service-select-card__desc">
                        {counter.description}
                      </p>

                      <div className="ql-service-select-card__metrics">
                        <div>
                          <span>Est. Wait</span>
                          <strong className="ql-text-primary">
                            <Clock size={13} /> {counter.estimatedWait}
                          </strong>
                        </div>
                        <div>
                          <span>Waiting</span>
                          <strong>
                            <Users size={13} /> {counter.waitingCount}
                          </strong>
                        </div>
                        <div>
                          <span>Next Token</span>
                          <strong>{counter.nextToken}</strong>
                        </div>
                      </div>

                      {isSelected && (
                        <span className="ql-service-select-card__selected-pill">
                          <CheckCircle2 size={14} /> Selected
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              <Card padding="lg" className="ql-empty-state">
                <h3>No matching services or counters</h3>
                <p>Try selecting another organization or clearing your filters.</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedOrg('All Service Centers');
                    setActiveCategory('All');
                    setSearchQuery('');
                  }}
                >
                  Reset Selection
                </Button>
              </Card>
            )}
          </div>

          {/* Right Column: Sticky Token Generation Summary */}
          <aside className="ql-booking-summary">
            <Card
              title="Token Booking Summary"
              subtitle="Review counter details before generating your token"
            >
              {activeCounter ? (
                <form className="ql-booking-summary__form" onSubmit={handleGenerateToken}>
                  <div className="ql-booking-summary__box">
                    <div className="ql-booking-summary__token-preview">
                      <span>Assigned Next Token</span>
                      <strong>{activeCounter.nextToken}</strong>
                    </div>

                    <div className="ql-booking-summary__rows">
                      <div>
                        <span>Service Center</span>
                        <strong>{activeCounter.organization}</strong>
                      </div>
                      <div>
                        <span>Service Name</span>
                        <strong>{activeCounter.name}</strong>
                      </div>
                      <div>
                        <span>Available Counter</span>
                        <strong>{activeCounter.counterNumber}</strong>
                      </div>
                      <div>
                        <span>Current Queue Position</span>
                        <strong>
                          {activeCounter.status === 'paused'
                            ? 'Paused'
                            : `#${activeCounter.waitingCount + 1} in Queue`}
                        </strong>
                      </div>
                      <div>
                        <span>Estimated Waiting Time</span>
                        <strong className="ql-text-primary">
                          {activeCounter.estimatedWait}
                        </strong>
                      </div>
                    </div>
                  </div>

                  <Input
                    label="Queue Priority"
                    as="select"
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                  >
                    <option value="Standard">Standard Queue</option>
                    <option value="Priority">Senior / Accessibility Priority</option>
                    <option value="Express">Express Document Drop-off</option>
                  </Input>

                  <Input
                    label="Visit Note (Optional)"
                    placeholder="e.g. Account verification, lab report pickup"
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                  />

                  <Button
                    type="submit"
                    size="lg"
                    fullWidth
                    loading={isGenerating}
                    disabled={activeCounter.status === 'paused'}
                    leftIcon={<Ticket size={18} />}
                  >
                    {activeCounter.status === 'paused'
                      ? 'Counter Temporarily Paused'
                      : 'Generate Token'}
                  </Button>
                </form>
              ) : (
                <p className="ql-booking-summary__empty">
                  Select an available service counter on the left to generate a token.
                </p>
              )}
            </Card>
          </aside>
        </div>
      )}
    </div>
  );
}
