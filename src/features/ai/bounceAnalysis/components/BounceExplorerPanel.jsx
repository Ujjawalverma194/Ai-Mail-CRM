import React from 'react';
import { ShieldAlert, Filter, Calendar, Mail, Server, Layers } from 'lucide-react';
import Card from '../../../../components/ui/Card';

export default function BounceExplorerPanel({ filters, activeFilter, setActiveFilter }) {
  if (!filters) return <div style={{ flex: '1 1 300px', maxWidth: '350px', backgroundColor: 'var(--bg-surface)' }} />;

  return (
    <div style={{ flex: '1 1 300px', maxWidth: '350px', borderRight: '1px solid var(--border-divider)', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-surface)', overflowX: 'hidden' }}>
      
      <div style={{ padding: 'var(--space-20)', borderBottom: '1px solid var(--border-divider)' }}>
        <h2 style={{ fontSize: '1.25rem', margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--text-primary)' }}>
          <ShieldAlert size={20} color="var(--color-primary)" /> Bounce Explorer
        </h2>
        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-muted)' }}>Filter delivery failures and analyze bounce categories.</p>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Categories Summary */}
        <div>
          <div style={{ marginBottom: '12px', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Failure Categories
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {filters.categories.map((cat, idx) => (
              <div 
                key={idx}
                onClick={() => setActiveFilter(prev => ({ ...prev, category: cat.name }))}
                style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px',
                  backgroundColor: activeFilter?.category === cat.name ? 'var(--bg-main)' : 'var(--bg-surface)',
                  border: `1px solid ${activeFilter?.category === cat.name ? 'var(--color-primary)' : 'var(--border-divider)'}`,
                  borderRadius: '6px', cursor: 'pointer', transition: 'all 0.2s'
                }}
                className="hover:bg-main"
              >
                <span style={{ fontSize: '0.875rem', fontWeight: 500, color: activeFilter?.category === cat.name ? 'var(--color-primary)' : 'var(--text-primary)' }}>{cat.name}</span>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, padding: '2px 8px', borderRadius: '12px', backgroundColor: 'var(--bg-surface)', color: 'var(--text-muted)' }}>
                  {cat.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Global Filters */}
        <div>
          <div style={{ marginBottom: '12px', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Global Filters
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            
            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                <Layers size={14} /> Campaign
              </label>
              <select style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-divider)', backgroundColor: 'var(--bg-main)', color: 'var(--text-primary)', fontSize: '0.875rem' }}>
                <option value="All">All Campaigns</option>
                {filters.campaigns.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                <Mail size={14} /> Sender Mailbox
              </label>
              <select style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-divider)', backgroundColor: 'var(--bg-main)', color: 'var(--text-primary)', fontSize: '0.875rem' }}>
                <option value="All">All Mailboxes</option>
                {filters.mailboxes.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>

            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                <Server size={14} /> Sending Domain
              </label>
              <select style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-divider)', backgroundColor: 'var(--bg-main)', color: 'var(--text-primary)', fontSize: '0.875rem' }}>
                <option value="All">All Domains</option>
                {filters.domains.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>

            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                <Calendar size={14} /> Date Range
              </label>
              <select style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-divider)', backgroundColor: 'var(--bg-main)', color: 'var(--text-primary)', fontSize: '0.875rem' }}>
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>This Month</option>
                <option>All Time</option>
              </select>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
