import React from 'react';
import Input from '../../../../components/ui/Input';

export default function ConfigurationPanel({ config, setConfig }) {
  
  const handleChange = (e) => {
    setConfig(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <aside style={{ width: '320px', backgroundColor: 'var(--bg-surface)', borderRight: '1px solid var(--border-divider)', display: 'flex', flexDirection: 'column' }}>
      
      <div style={{ padding: 'var(--space-16)', borderBottom: '1px solid var(--border-divider)' }}>
        <h3 style={{ margin: 0, fontSize: '1rem' }}>Configuration</h3>
        <p className="text-muted" style={{ margin: '4px 0 0', fontSize: '0.8125rem' }}>Select data sources and metrics.</p>
      </div>

      <div style={{ padding: 'var(--space-16)', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-20)' }}>
        
        {/* Data Source */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
          <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Data Source</label>
          <select name="dataSource" value={config.dataSource} onChange={handleChange} style={{ padding: '8px 12px', borderRadius: '4px', border: '1px solid var(--border-divider)', outline: 'none', backgroundColor: 'var(--bg-main)' }}>
            <option value="campaigns">Campaign Performance</option>
            <option value="audience">Audience Growth</option>
            <option value="automations">Automation Runs</option>
          </select>
        </div>

        {/* Date Range */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
          <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Date Range</label>
          <select name="dateRange" value={config.dateRange} onChange={handleChange} style={{ padding: '8px 12px', borderRadius: '4px', border: '1px solid var(--border-divider)', outline: 'none', backgroundColor: 'var(--bg-main)' }}>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="1y">Last Year</option>
          </select>
        </div>

        <hr style={{ margin: 0, border: 'none', borderTop: '1px solid var(--border-divider)' }} />

        {/* Visualization */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
          <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Visualization Type</label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            {['line', 'bar', 'area', 'pie', 'table'].map(type => (
              <button 
                key={type}
                onClick={() => setConfig(prev => ({ ...prev, type }))}
                style={{ 
                  padding: '8px', 
                  borderRadius: '4px', 
                  border: '1px solid', 
                  borderColor: config.type === type ? 'var(--color-primary)' : 'var(--border-divider)',
                  backgroundColor: config.type === type ? 'rgba(37,99,235,0.05)' : 'var(--bg-main)',
                  color: config.type === type ? 'var(--color-primary)' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  textTransform: 'capitalize',
                  fontSize: '0.875rem'
                }}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Filter Placeholders */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
          <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Filters</label>
          <Input placeholder="Filter by Campaign Name..." />
          <Input placeholder="Filter by Tag..." />
        </div>

      </div>
    </aside>
  );
}
