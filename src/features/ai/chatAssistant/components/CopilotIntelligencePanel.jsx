import React from 'react';
import { Network, Activity, ShieldCheck, MailCheck, ShieldAlert, Target, Rocket, Zap, ExternalLink, Flame } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CopilotIntelligencePanel({ intelligence }) {
  if (!intelligence) return null;

  const modules = [
    { key: 'spamRisk', title: 'Spam Risk', icon: ShieldAlert, color: 'var(--danger-color)', bg: 'var(--danger-light)' },
    { key: 'inboxPrediction', title: 'Inbox Prediction', icon: MailCheck, color: 'var(--success-color)', bg: 'var(--success-light)' },
    { key: 'smtpHealth', title: 'SMTP Health', icon: Activity, color: 'var(--primary-color)', bg: 'var(--primary-light)' },
    { key: 'warmup', title: 'Warm-up Status', icon: Flame, color: '#F59E0B', bg: '#FEF3C7' },
    { key: 'compliance', title: 'Compliance Score', icon: ShieldCheck, color: 'var(--success-color)', bg: 'var(--success-light)' },
    { key: 'leadScoring', title: 'Lead Intelligence', icon: Target, color: 'var(--danger-color)', bg: 'var(--danger-light)' },
    { key: 'campaignOpt', title: 'Campaign Health', icon: Rocket, color: '#8B5CF6', bg: '#EDE9FE' },
    { key: 'validation', title: 'List Validation', icon: Network, color: 'var(--primary-color)', bg: 'var(--primary-light)' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '16px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Zap size={18} color="var(--primary-color)" />
        </div>
        <div>
          <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)' }}>Live Intelligence</h2>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Cross-module CRM telemetry</p>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingRight: '4px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {modules.map((mod, i) => {
          const data = intelligence[mod.key];
          if (!data) return null;
          
          return (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              style={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '6px', background: mod.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <mod.icon size={14} color={mod.color} />
                  </div>
                  <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>{mod.title}</span>
                </div>
                <a href={data.module} title="Open Module" style={{ color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex' }}>
                  <ExternalLink size={14} />
                </a>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '2px' }}>{data.status}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{data.score}</div>
                </div>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>
                  {data.lastUpdated}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Global Quick Actions */}
      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>Global Actions</h3>
        {[
          'Generate Executive Summary',
          'Optimize Deliverability',
          'Export CRM Audit'
        ].map((action, i) => (
          <button 
            key={i}
            style={{ width: '100%', padding: '10px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-primary)', fontSize: '0.875rem', fontWeight: 500, cursor: 'pointer', transition: 'border-color 0.2s' }}
            onMouseOver={e => e.currentTarget.style.borderColor = 'var(--primary-color)'}
            onMouseOut={e => e.currentTarget.style.borderColor = 'var(--border-color)'}
          >
            {action} <Zap size={14} color="var(--primary-color)" />
          </button>
        ))}
      </div>

    </div>
  );
}
