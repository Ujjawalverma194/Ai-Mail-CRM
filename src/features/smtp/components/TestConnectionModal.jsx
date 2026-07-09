import React, { useState } from 'react';
import { X, Loader, CheckCircle, XCircle } from 'lucide-react';
import { smtpService } from '../services/smtpService';
import Button from '../../../components/ui/Button';

export default function TestConnectionModal({ isOpen, onClose, config }) {
  const [status, setStatus] = useState('idle'); // idle, testing, success, error
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const handleTest = async () => {
    setStatus('testing');
    setMessage('');
    
    try {
      const res = await smtpService.testConnection(config);
      setStatus(res.success ? 'success' : 'error');
      setMessage(res.message);
    } catch (err) {
      setStatus('error');
      setMessage('An unexpected error occurred.');
    }
  };

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ backgroundColor: 'var(--bg-surface)', width: '400px', borderRadius: 'var(--radius-cards)', boxShadow: 'var(--shadow-lg)', overflow: 'hidden' }}>
        
        <div style={{ padding: 'var(--space-16) var(--space-20)', borderBottom: '1px solid var(--border-divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0, fontSize: '1.125rem' }}>Test Connection</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>
        </div>

        <div style={{ padding: 'var(--space-24)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-16)' }}>
          
          <div style={{ textAlign: 'center' }}>
            <p style={{ margin: '0 0 8px', fontWeight: 500 }}>Connecting to {config.host || 'SMTP Server'}</p>
            <p className="text-muted" style={{ margin: 0, fontSize: '0.875rem' }}>Port: {config.port || '587'}</p>
          </div>

          <div style={{ height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {status === 'idle' && (
              <Button variant="primary" onClick={handleTest}>Start Test</Button>
            )}
            
            {status === 'testing' && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: 'var(--color-primary)' }}>
                <Loader size={32} className="spinner" />
                <span style={{ fontSize: '0.875rem' }}>Authenticating...</span>
              </div>
            )}

            {status === 'success' && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: 'var(--color-success)' }}>
                <CheckCircle size={32} />
                <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Connection Successful</span>
              </div>
            )}

            {status === 'error' && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: 'var(--color-danger)' }}>
                <XCircle size={32} />
                <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Connection Failed</span>
              </div>
            )}
          </div>

          {message && (
            <div style={{ width: '100%', padding: '12px', backgroundColor: 'var(--bg-main)', borderRadius: '4px', fontSize: '0.875rem', color: status === 'error' ? 'var(--color-danger)' : 'var(--text-secondary)', textAlign: 'center' }}>
              {message}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
