import React, { useState, useMemo } from 'react';
import { Search, RefreshCw } from 'lucide-react';
import { Input, Button, Card, LoadingIndicator } from '../components/ui';
import { CounterCard } from '../components/queue/CounterCard';
import { BookTokenModal } from '../components/queue/BookTokenModal';
import { SERVICE_COUNTERS, SERVICE_CATEGORIES } from '../assets/mockData';
import './CountersPage.css';

export function CountersPage({ onBookToken }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedCounter, setSelectedCounter] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const filteredCounters = useMemo(() => {
    return SERVICE_COUNTERS.filter((counter) => {
      const matchesCategory =
        activeCategory === 'All' || counter.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        counter.name.toLowerCase().includes(q) ||
        counter.location.toLowerCase().includes(q) ||
        counter.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  const handlePreviewRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 750);
  };

  return (
    <div className="ql-counters-page ql-fade-in">
      <div className="ql-page-header">
        <div>
          <h1 className="ql-page-title">Service Counters</h1>
          <p className="ql-page-subtitle">
            Browse available desks, inspect live wait times, and reserve your digital token.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          leftIcon={<RefreshCw size={15} />}
          loading={isRefreshing}
          onClick={handlePreviewRefresh}
        >
          Refresh Queue Status
        </Button>
      </div>

      {/* Filters Toolbar */}
      <Card className="ql-counters-toolbar" padding="md">
        <div className="ql-counters-toolbar__row">
          <div className="ql-counters-toolbar__search">
            <Input
              placeholder="Search by counter name, branch, or service..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search size={16} />}
            />
          </div>

          <div className="ql-category-pills" role="tablist" aria-label="Service categories">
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

      {/* Content Grid */}
      {isRefreshing ? (
        <div className="ql-grid-3">
          {[1, 2, 3].map((item) => (
            <Card key={item} padding="lg">
              <LoadingIndicator variant="skeleton" label="Refreshing counters" />
            </Card>
          ))}
        </div>
      ) : filteredCounters.length > 0 ? (
        <div className="ql-grid-3">
          {filteredCounters.map((counter) => (
            <CounterCard
              key={counter.id}
              counter={counter}
              onBook={setSelectedCounter}
            />
          ))}
        </div>
      ) : (
        <Card padding="lg" className="ql-empty-state">
          <h3>No matching service counters</h3>
          <p>Try clearing your search filter or choosing another category.</p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('All');
            }}
          >
            Reset Filters
          </Button>
        </Card>
      )}

      <BookTokenModal
        counter={selectedCounter}
        isOpen={Boolean(selectedCounter)}
        onClose={() => setSelectedCounter(null)}
        onConfirmBooking={onBookToken}
      />
    </div>
  );
}
