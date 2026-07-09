import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ServerCrash } from 'lucide-react';
import Button from '../../components/ui/Button';

export default function ServerError() {
  const navigate = useNavigate();

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-main)', color: 'var(--text-primary)' }}>
      <ServerCrash size={64} color="var(--color-danger)" style={{ marginBottom: '24px' }} />
      <h1 style={{ fontSize: '2.5rem', margin: '0 0 16px' }}>500 Internal Server Error</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', textAlign: 'center', maxWidth: '450px' }}>
        The server encountered an unexpected condition that prevented it from fulfilling the request. Our engineering team has been automatically notified.
      </p>
      <div style={{ display: 'flex', gap: '16px' }}>
        <Button variant="outline" onClick={() => window.location.reload()}>Try Again</Button>
        <Button variant="primary" onClick={() => navigate('/dashboard')}>Return to Dashboard</Button>
      </div>
    </div>
  );
}
