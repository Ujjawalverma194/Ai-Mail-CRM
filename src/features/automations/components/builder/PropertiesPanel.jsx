import React from 'react';
import { X } from 'lucide-react';
import Input from '../../../../components/ui/Input';

export default function PropertiesPanel({ selectedNode, onClose }) {
  if (!selectedNode) return null;

  const data = selectedNode.data;

  return (
    <aside style={{ width: '320px', backgroundColor: 'var(--bg-surface)', borderLeft: '1px solid var(--border-divider)', display: 'flex', flexDirection: 'column' }}>
      
      <div style={{ padding: 'var(--space-16)', borderBottom: '1px solid var(--border-divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0, fontSize: '1rem' }}>Configure {data.label}</h3>
        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
          <X size={16} />
        </button>
      </div>

      <div style={{ padding: 'var(--space-16)', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
        
        <Input label="Step Name" defaultValue={data.label} />
        
        {data.type === 'email' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Select Email Template</label>
            <select style={{ padding: '8px 12px', borderRadius: '4px', border: '1px solid var(--border-divider)', outline: 'none' }}>
              <option>Select template...</option>
              <option>Welcome Series 1</option>
              <option>Promo Offer</option>
            </select>
          </div>
        )}

        {data.type === 'wait' && (
          <div style={{ display: 'flex', gap: 'var(--space-8)' }}>
            <div style={{ flex: 1 }}><Input type="number" label="Duration" defaultValue="1" /></div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Unit</label>
                <select style={{ padding: '8px 12px', borderRadius: '4px', border: '1px solid var(--border-divider)', outline: 'none' }}>
                  <option>Hours</option>
                  <option selected>Days</option>
                  <option>Weeks</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {data.type === 'trigger' && (
          <p className="text-muted" style={{ fontSize: '0.875rem' }}>This workflow triggers when a contact is added to the system.</p>
        )}

      </div>
    </aside>
  );
}
