import React from 'react';
import Button from '../../../../components/ui/Button';

export default function Step3Content({ data, updateData }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-20)' }}>
      <h2 style={{ margin: '0 0 var(--space-8)' }}>Design Your Email</h2>
      <p className="text-muted" style={{ margin: '0 0 var(--space-20)' }}>Select a template or use the drag-and-drop editor to create your content.</p>
      
      {/* Placeholder for real email editor */}
      <div style={{ 
        width: '100%', 
        height: '400px', 
        border: '2px dashed var(--border-divider)', 
        borderRadius: 'var(--radius-cards)', 
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center', 
        justifyContent: 'center',
        backgroundColor: 'var(--bg-surface)'
      }}>
        <h3 style={{ margin: '0 0 var(--space-8)', color: 'var(--text-muted)' }}>Email Editor Placeholder</h3>
        <p className="text-muted" style={{ margin: '0 0 var(--space-20)' }}>The visual editor will be integrated here.</p>
        <Button variant="outline" onClick={() => updateData({ contentConfigured: true })}>
          {data.contentConfigured ? 'Edit Template' : 'Choose Template'}
        </Button>
      </div>
    </div>
  );
}
