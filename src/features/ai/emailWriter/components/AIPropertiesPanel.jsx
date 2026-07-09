import React from 'react';
import Button from '../../../../components/ui/Button';
import { Send, FileText, CheckSquare, Download } from 'lucide-react';

export default function AIPropertiesPanel({ subject, previewText, wordCount, onCreateCampaign, onSaveDraft }) {
  return (
    <div style={{ width: '300px', backgroundColor: 'var(--bg-surface)', borderLeft: '1px solid var(--border-divider)', display: 'flex', flexDirection: 'column', height: 'calc(100vh - 60px)' }}>
      
      <div style={{ padding: 'var(--space-16)', borderBottom: '1px solid var(--border-divider)' }}>
        <h3 style={{ margin: 0, fontSize: '1rem' }}>Email Properties</h3>
      </div>

      <div style={{ flex: 1, padding: 'var(--space-16)', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-20)' }}>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
          <span className="text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Subject Line</span>
          <div style={{ padding: 'var(--space-12)', backgroundColor: 'var(--bg-main)', borderRadius: '4px', border: '1px solid var(--border-divider)', fontSize: '0.875rem', minHeight: '40px' }}>
            {subject || 'Not generated yet...'}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
          <span className="text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Preview Text</span>
          <div style={{ padding: 'var(--space-12)', backgroundColor: 'var(--bg-main)', borderRadius: '4px', border: '1px solid var(--border-divider)', fontSize: '0.875rem', minHeight: '60px' }}>
            {previewText || 'Not generated yet...'}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-12) 0', borderBottom: '1px solid var(--border-divider)' }}>
          <span className="text-muted" style={{ fontSize: '0.875rem' }}>Word Count</span>
          <span style={{ fontWeight: 500 }}>{wordCount || 0}</span>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-12) 0', borderBottom: '1px solid var(--border-divider)' }}>
          <span className="text-muted" style={{ fontSize: '0.875rem' }}>Read Time</span>
          <span style={{ fontWeight: 500 }}>{wordCount ? Math.ceil(wordCount / 200) + ' min' : '-'}</span>
        </div>

      </div>

      <div style={{ padding: 'var(--space-16)', borderTop: '1px solid var(--border-divider)', display: 'flex', flexDirection: 'column', gap: 'var(--space-12)' }}>
        <Button variant="primary" iconLeft={<Send size={16} />} style={{ width: '100%', justifyContent: 'center' }} disabled={!wordCount} onClick={onCreateCampaign}>
          Create Campaign
        </Button>
        <Button variant="outline" iconLeft={<CheckSquare size={16} />} style={{ width: '100%', justifyContent: 'center' }} disabled={!wordCount} onClick={onSaveDraft}>
          Save as Draft
        </Button>
      </div>

    </div>
  );
}
