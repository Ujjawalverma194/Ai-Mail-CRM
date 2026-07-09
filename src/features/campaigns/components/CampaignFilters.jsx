import React from 'react';
import { Search, Filter } from 'lucide-react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { CAMPAIGN_STATUSES } from '../data/mockCampaigns';

export default function CampaignFilters({ search, onSearchChange, statusFilter, onStatusChange }) {
  const tabs = ['All', ...CAMPAIGN_STATUSES];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-20)', marginBottom: 'var(--space-20)' }}>
      
      {/* Status Tabs */}
      <div style={{ display: 'flex', gap: 'var(--space-12)', borderBottom: '1px solid var(--border-divider)', overflowX: 'auto', paddingBottom: 'var(--space-8)' }}>
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => onStatusChange(tab)}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: statusFilter === tab ? '2px solid var(--color-primary)' : '2px solid transparent',
              color: statusFilter === tab ? 'var(--color-primary)' : 'var(--text-muted)',
              fontWeight: statusFilter === tab ? 500 : 400,
              padding: '0 var(--space-8) var(--space-8)',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'all var(--transition-fast)'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Search and Advanced Filters */}
      <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
        <div style={{ flex: 1, maxWidth: '400px' }}>
          <Input 
            type="text"
            placeholder="Search campaigns by name..."
            prefix={<Search size={16} />}
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        <Button variant="outline" iconLeft={<Filter size={16} />}>
          Date Range
        </Button>
      </div>

    </div>
  );
}
