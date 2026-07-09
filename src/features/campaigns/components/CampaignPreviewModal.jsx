import React, { useState } from 'react';
import Modal from '../../../components/overlays/Modal';
import { Monitor, Smartphone, Tablet } from 'lucide-react';

export default function CampaignPreviewModal({ isOpen, onClose }) {
  const [device, setDevice] = useState('desktop'); // desktop, tablet, mobile

  const getWidth = () => {
    if (device === 'mobile') return '320px';
    if (device === 'tablet') return '768px';
    return '100%';
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Email Preview">
      <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-12)', marginBottom: 'var(--space-24)' }}>
        <button 
          onClick={() => setDevice('desktop')}
          style={{ background: device === 'desktop' ? 'var(--color-primary)' : 'var(--bg-main)', color: device === 'desktop' ? '#fff' : 'var(--text-muted)', border: 'none', padding: '8px', borderRadius: '4px', cursor: 'pointer' }}
        ><Monitor size={20} /></button>
        <button 
          onClick={() => setDevice('tablet')}
          style={{ background: device === 'tablet' ? 'var(--color-primary)' : 'var(--bg-main)', color: device === 'tablet' ? '#fff' : 'var(--text-muted)', border: 'none', padding: '8px', borderRadius: '4px', cursor: 'pointer' }}
        ><Tablet size={20} /></button>
        <button 
          onClick={() => setDevice('mobile')}
          style={{ background: device === 'mobile' ? 'var(--color-primary)' : 'var(--bg-main)', color: device === 'mobile' ? '#fff' : 'var(--text-muted)', border: 'none', padding: '8px', borderRadius: '4px', cursor: 'pointer' }}
        ><Smartphone size={20} /></button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', backgroundColor: '#f3f4f6', padding: 'var(--space-24)', borderRadius: 'var(--radius-cards)', overflowX: 'auto', minHeight: '400px' }}>
        <div style={{ 
          width: getWidth(), 
          backgroundColor: '#ffffff', 
          transition: 'width 0.3s ease', 
          border: '1px solid #e5e7eb',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          color: '#1f2937',
          padding: '40px'
        }}>
          {/* Placeholder Email Template */}
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <h2 style={{ color: '#2563eb', margin: '0 0 16px 0' }}>Acme Corp</h2>
            <h1 style={{ fontSize: '24px', margin: '0 0 16px 0' }}>Exciting News Inside! ✨</h1>
            <p style={{ color: '#4b5563', lineHeight: '1.6' }}>We are thrilled to announce our latest product update. It brings tons of new features requested by you, our community.</p>
          </div>
          
          <div style={{ backgroundColor: '#f9fafb', padding: '24px', borderRadius: '8px', marginBottom: '24px' }}>
            <ul style={{ color: '#4b5563', lineHeight: '1.6', margin: 0, paddingLeft: '20px' }}>
              <li>Advanced AI Analytics</li>
              <li>Multi-step automations</li>
              <li>New gorgeous templates</li>
            </ul>
          </div>

          <div style={{ textAlign: 'center' }}>
            <a href="#" style={{ display: 'inline-block', backgroundColor: '#2563eb', color: '#ffffff', textDecoration: 'none', padding: '12px 24px', borderRadius: '6px', fontWeight: 'bold' }}>
              View the Update
            </a>
          </div>
        </div>
      </div>
    </Modal>
  );
}
