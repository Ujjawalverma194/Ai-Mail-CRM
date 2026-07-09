import React from 'react';

const mockSegments = [
  { id: 'seg1', name: 'All Subscribers', count: '12,450' },
  { id: 'seg2', name: 'Active Users (30 days)', count: '4,210' },
  { id: 'seg3', name: 'Inactive Users', count: '1,890' },
  { id: 'seg4', name: 'VIP Customers', count: '450' }
];

export default function Step2Audience({ data, updateData }) {
  const handleSelect = (segmentId) => {
    updateData({ audience: segmentId });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-20)' }}>
      <h2 style={{ margin: '0 0 var(--space-8)' }}>Who are you sending this to?</h2>
      <p className="text-muted" style={{ margin: '0 0 var(--space-20)' }}>Select a predefined segment or contact list to receive this campaign.</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-16)' }}>
        {mockSegments.map(seg => (
          <div 
            key={seg.id}
            onClick={() => handleSelect(seg.id)}
            style={{ 
              padding: 'var(--space-20)', 
              border: data.audience === seg.id ? '2px solid var(--color-primary)' : '1px solid var(--border-divider)', 
              borderRadius: 'var(--radius-cards)',
              backgroundColor: data.audience === seg.id ? 'rgba(37,99,235,0.05)' : 'var(--bg-surface)',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            <h4 style={{ margin: '0 0 var(--space-4)', color: data.audience === seg.id ? 'var(--color-primary)' : 'inherit' }}>{seg.name}</h4>
            <span className="text-muted" style={{ fontSize: '0.875rem' }}>{seg.count} contacts</span>
          </div>
        ))}
      </div>
    </div>
  );
}
