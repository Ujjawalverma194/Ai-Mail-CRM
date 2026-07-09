import React from 'react';

const NODE_TYPES = [
  { type: 'email', label: 'Send Email', icon: 'Mail', desc: 'Send an automated email template.' },
  { type: 'wait', label: 'Time Delay', icon: 'Clock', desc: 'Wait a specific amount of time.' },
  { type: 'condition', label: 'If / Else', icon: 'Filter', desc: 'Split based on conditions.' },
  { type: 'tag', label: 'Add Tag', icon: 'Tag', desc: 'Add a tag to the contact.' }
];

export default function Sidebar() {
  const onDragStart = (event, nodeType, label) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.setData('application/reactflow-label', label);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside style={{ width: '280px', backgroundColor: 'var(--bg-surface)', borderRight: '1px solid var(--border-divider)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: 'var(--space-16)', borderBottom: '1px solid var(--border-divider)' }}>
        <h3 style={{ margin: 0, fontSize: '1rem' }}>Blocks</h3>
        <p className="text-muted" style={{ margin: '4px 0 0', fontSize: '0.8125rem' }}>Drag and drop to add steps.</p>
      </div>

      <div style={{ padding: 'var(--space-16)', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-12)' }}>
        {NODE_TYPES.map(node => (
          <div 
            key={node.type}
            onDragStart={(event) => onDragStart(event, node.type, node.label)}
            draggable
            style={{ 
              padding: '12px', 
              border: '1px solid var(--border-divider)', 
              borderRadius: '6px', 
              backgroundColor: 'var(--bg-main)',
              cursor: 'grab',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <span style={{ fontWeight: 500, fontSize: '0.875rem' }}>{node.label}</span>
            <span className="text-muted" style={{ fontSize: '0.75rem', marginTop: '4px' }}>{node.desc}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}
