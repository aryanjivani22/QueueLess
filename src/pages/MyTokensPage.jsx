import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Calendar, ArrowRight, XCircle } from 'lucide-react';
import { Card, Input, StatusBadge, Button } from '../components/ui';
import './MyTokensPage.css';

const STATUS_FILTERS = ['all', 'waiting', 'serving', 'completed', 'cancelled'];

export function MyTokensPage({ tokens = [], onCancelToken }) {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filteredTokens = useMemo(() => {
    return tokens.filter((token) => {
      const matchesStatus = filter === 'all' || token.status === filter;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        token.tokenNumber.toLowerCase().includes(q) ||
        token.counterName.toLowerCase().includes(q) ||
        token.purpose.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [tokens, filter, search]);

  return (
    <div className="ql-tokens-page ql-fade-in">
      <div className="ql-page-header">
        <div>
          <h1 className="ql-page-title">My Digital Tokens</h1>
          <p className="ql-page-subtitle">
            View active passes, monitor wait estimates, and review past visits.
          </p>
        </div>

        <Link to="/counters">
          <Button size="sm" rightIcon={<ArrowRight size={15} />}>
            Book Another Token
          </Button>
        </Link>
      </div>

      <Card className="ql-tokens-toolbar" padding="md">
        <div className="ql-tokens-toolbar__row">
          <div className="ql-tokens-toolbar__search">
            <Input
              placeholder="Search token ID, counter, or purpose..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              leftIcon={<Search size={16} />}
            />
          </div>

          <div className="ql-tokens-tabs" role="tablist">
            {STATUS_FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={filter === item}
                className={`ql-tokens-tab ${filter === item ? 'ql-tokens-tab--active' : ''}`}
                onClick={() => setFilter(item)}
              >
                {item === 'all' ? 'All Tokens' : item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <div className="ql-tokens-list">
        {filteredTokens.map((token) => {
          const isActive = token.status === 'waiting' || token.status === 'serving';
          return (
            <Card key={token.id} hoverable className="ql-token-row">
              <div className="ql-token-row__inner">
                <div className="ql-token-row__left">
                  <div className="ql-token-row__code">{token.tokenNumber}</div>
                  <div>
                    <div className="ql-token-row__badges">
                      <StatusBadge
                        status={token.status}
                        pulse={token.status === 'waiting' || token.status === 'serving'}
                      />
                      <span className="ql-token-row__priority">{token.priority}</span>
                    </div>
                    <h3 className="ql-token-row__title">{token.counterName}</h3>
                    <p className="ql-token-row__meta">
                      <span>
                        <MapPin size={13} /> {token.location}
                      </span>
                      <span>
                        <Calendar size={13} /> {token.bookedAt}
                      </span>
                    </p>
                    <p className="ql-token-row__purpose">Service: {token.purpose}</p>
                  </div>
                </div>

                <div className="ql-token-row__right">
                  {isActive && (
                    <div className="ql-token-row__wait">
                      <span>
                        {token.status === 'serving'
                          ? 'Proceed to counter'
                          : `Est. ${token.estimatedWaitMins} mins`}
                      </span>
                      <strong>
                        {token.status === 'serving'
                          ? 'Now Serving'
                          : `${token.positionInQueue} ahead`}
                      </strong>
                    </div>
                  )}

                  <div className="ql-token-row__actions">
                    {isActive && (
                      <>
                        <Link to="/tracker">
                          <Button size="sm" variant="outline">
                            Track Live
                          </Button>
                        </Link>
                        {onCancelToken && (
                          <Button
                            size="sm"
                            variant="ghost"
                            leftIcon={<XCircle size={14} />}
                            onClick={() => onCancelToken(token.id)}
                          >
                            Cancel
                          </Button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}

        {filteredTokens.length === 0 && (
          <Card padding="lg" className="ql-empty-state">
            <h3>No tokens found</h3>
            <p>Adjust your search or status filter to see your digital tokens.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
