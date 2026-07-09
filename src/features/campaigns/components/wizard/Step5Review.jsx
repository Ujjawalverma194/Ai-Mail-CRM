import React from 'react';
import { CheckCircle2, AlertTriangle } from 'lucide-react';

export default function Step5Review({ data }) {
  const isReady = data.name && data.subject && data.senderEmail && data.audience && data.contentConfigured;

  const Row = ({ label, value, valid }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-12) 0', borderBottom: '1px solid var(--border-divider)' }}>
      <span className="text-muted">{label}</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)' }}>
        <span style={{ fontWeight: 500 }}>{value || 'Not set'}</span>
        {valid ? <CheckCircle2 size={16} className="text-success" /> : <AlertTriangle size={16} className="text-warning" />}
      </div>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-20)' }}>
      <h2 style={{ margin: '0 0 var(--space-8)' }}>Review and Confirm</h2>
      <p className="text-muted" style={{ margin: '0 0 var(--space-20)' }}>Ensure everything is correct before launching your campaign.</p>
      
      {!isReady && (
        <div style={{ padding: 'var(--space-12)', backgroundColor: 'rgba(245,158,11,0.1)', color: 'var(--color-warning)', borderRadius: 'var(--radius-buttons)', display: 'flex', alignItems: 'center', gap: 'var(--space-8)' }}>
          <AlertTriangle size={18} />
          <span style={{ fontWeight: 500 }}>Some required fields are missing. Please go back and complete them.</span>
        </div>
      )}

      <div style={{ border: '1px solid var(--border-divider)', borderRadius: 'var(--radius-cards)', padding: '0 var(--space-20)' }}>
        <Row label="Campaign Name" value={data.name} valid={!!data.name} />
        <Row label="Subject Line" value={data.subject} valid={!!data.subject} />
        <Row label="Sender Info" value={data.senderName ? (data.senderName + ' <' + data.senderEmail + '>') : ''} valid={!!data.senderEmail} />
        <Row label="Audience" value={data.audience ? (data.audience + ' Segment') : ''} valid={!!data.audience} />
        <Row label="Email Content" value={data.contentConfigured ? 'Template Designed' : ''} valid={!!data.contentConfigured} />
        <Row label="Delivery" value={data.scheduleType === 'now' ? 'Send Immediately' : (data.scheduleType === 'ai' ? 'AI Optimized' : 'Scheduled')} valid={true} />
      </div>
    </div>
  );
}
