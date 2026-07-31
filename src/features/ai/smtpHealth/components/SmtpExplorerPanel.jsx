import React from 'react';
import { Server, Filter, Globe, Shield, Activity, Search } from 'lucide-react';
import Input from '../../../../components/ui/Input';

export default function SmtpExplorerPanel({ filters, activeFilter, setActiveFilter }) {
  if (!filters) return <div style={{ flex: '1 1 300px', maxWidth: '350px', backgroundColor: 'var(--bg-surface)' }} />;

  const getStatusDot = (isActive) => (
    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: isActive ? 'var(--color-success)' : 'var(--border-divider)' }} />
  );

  return (
    <div style={{ flex: '1 1 300px', maxWidth: '350px', borderRight: '1px solid var(--border-divider)', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-surface)', overflowX: 'hidden' }}>
      
      <div style={{ padding: 'var(--space-20)', borderBottom: '1px solid var(--border-divider)' }}>
        <h2 style={{ fontSize: '1.25rem', margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--text-primary)' }}>
          <Server size={20} color="var(--color-primary)" /> Infrastructure
        </h2>
        <Input 
          placeholder="Search servers or IPs..." 
          icon={<Search size={16} />}
        />
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Providers */}
        <div>
          <div style={{ marginBottom: '12px', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', gap: '6px' }}>
             <Activity size={14}/> SMTP Providers
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {filters.providers.map((p, idx) => (
              <div 
                key={idx}
                onClick={() => setActiveFilter(prev => ({ ...prev, provider: p }))}
                style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px',
                  backgroundColor: activeFilter?.provider === p ? 'var(--bg-main)' : 'transparent',
                  border: `1px solid ${activeFilter?.provider === p ? 'var(--color-primary)' : 'var(--border-divider)'}`,
                  borderRadius: '6px', cursor: 'pointer', transition: 'all 0.2s'
                }}
                className="hover:bg-main"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {getStatusDot(true)}
                  <span style={{ fontSize: '0.875rem', fontWeight: 500, color: activeFilter?.provider === p ? 'var(--color-primary)' : 'var(--text-primary)' }}>{p}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Server Pools */}
        <div>
          <div style={{ marginBottom: '12px', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Server size={14} /> Server Pools
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {filters.pools.map((pool, idx) => (
               <div key={idx} style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', padding: '6px 12px', cursor: 'pointer', borderRadius: '4px' }} className="hover:bg-main">
                 {pool}
               </div>
            ))}
          </div>
        </div>

        {/* Domains */}
        <div>
          <div style={{ marginBottom: '12px', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Globe size={14} /> Active Domains
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {filters.domains.map((d, idx) => (
               <div key={idx} style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', padding: '6px 12px', cursor: 'pointer', borderRadius: '4px' }} className="hover:bg-main">
                 {d}
               </div>
            ))}
          </div>
        </div>
        
        {/* IPs */}
        <div>
          <div style={{ marginBottom: '12px', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Shield size={14} /> IP Addresses
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {filters.ips.map((ip, idx) => (
               <div key={idx} style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', padding: '6px 12px', cursor: 'pointer', borderRadius: '4px', display: 'flex', justifyContent: 'space-between' }}>
                 <span>{ip.split(' ')[0]}</span>
                 <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{ip.split(' ')[1]}</span>
               </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
