import React from 'react';
import { ShieldCheck, ShieldAlert, Globe, Server, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProtectionCenterPanel({ data }) {
  if (!data) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>Protection Center</h2>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Active brand shields</p>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingRight: '8px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Protected Domains */}
        <div>
          <h3 style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>
            Protected Domains
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {data.domains.map((domain, index) => (
              <motion.div 
                key={domain.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'var(--bg-surface)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Globe size={16} color={domain.status === 'Warning' ? 'var(--color-warning)' : 'var(--color-primary)'} />
                  <div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)' }}>{domain.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Score: {domain.score}</div>
                  </div>
                </div>
                {domain.status === 'Protected' ? (
                  <ShieldCheck size={16} color="var(--color-success)" />
                ) : (
                  <ShieldAlert size={16} color="var(--color-warning)" />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Cross-Module Signals */}
        <div>
          <h3 style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>
            Active AI Monitors
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {data.crossModuleSignals.map((signal, index) => (
              <motion.div 
                key={signal.module}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 + 0.3 }}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', background: 'var(--bg-surface)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {signal.status === 'Warning' ? (
                    <AlertTriangle size={14} color="var(--color-warning)" />
                  ) : (
                    <Server size={14} color="var(--color-primary)" />
                  )}
                  <span style={{ fontSize: '0.8125rem', color: 'var(--text-primary)', fontWeight: 500 }}>{signal.module}</span>
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: signal.contribution.startsWith('+') ? 'var(--color-success)' : 'var(--color-danger)' }}>
                  {signal.contribution}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
