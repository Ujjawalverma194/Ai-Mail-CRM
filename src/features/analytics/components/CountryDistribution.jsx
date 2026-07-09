import React from 'react';
import Card from '../../../components/ui/Card';

export default function CountryDistribution({ data }) {
  if (!data || data.length === 0) return null;

  return (
    <Card style={{ padding: 'var(--space-24)', height: '400px', display: 'flex', flexDirection: 'column' }}>
      <h3 style={{ margin: '0 0 var(--space-20)', fontSize: '1.125rem' }}>Top Countries</h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)', flex: 1, overflowY: 'auto' }}>
        {data.map((item, idx) => (
          <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
              <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{item.country}</span>
              <span className="text-muted">{item.percentage}% ({item.users.toLocaleString()})</span>
            </div>
            
            <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--bg-main)', borderRadius: '4px', overflow: 'hidden' }}>
              <div 
                style={{ 
                  width: item.percentage + '%', 
                  height: '100%', 
                  backgroundColor: 'var(--color-primary)', 
                  borderRadius: '4px' 
                }} 
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
