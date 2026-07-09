import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-main)', color: 'var(--text-primary)' }}>
      <h1 style={{ fontSize: '6rem', margin: 0, color: 'var(--color-primary)', fontWeight: 800 }}>404</h1>
      <h2 style={{ fontSize: '1.5rem', margin: '0 0 16px' }}>Page Not Found</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', textAlign: 'center', maxWidth: '400px' }}>
        The page you are looking for does not exist or has been moved. Check the URL or navigate back home.
      </p>
      <Button variant="primary" onClick={() => navigate('/dashboard')}>Return to Dashboard</Button>
    </div>
  );
}
