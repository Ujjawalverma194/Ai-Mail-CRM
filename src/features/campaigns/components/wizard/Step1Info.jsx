import React from 'react';
import Input from '../../../../components/ui/Input';

export default function Step1Info({ data, updateData }) {
  const handleChange = (e) => updateData({ [e.target.name]: e.target.value });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-20)' }}>
      <h2 style={{ margin: '0 0 var(--space-8)' }}>Campaign Information</h2>
      <p className="text-muted" style={{ margin: '0 0 var(--space-20)' }}>Let's start with the basics. Give your campaign a name and a catchy subject line.</p>
      
      <Input label="Campaign Name (Internal)" name="name" value={data.name} onChange={handleChange} placeholder="e.g. Q3 Product Launch" required />
      
      <div style={{ padding: 'var(--space-20)', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-divider)', borderRadius: 'var(--radius-cards)', display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
        <h4 style={{ margin: 0 }}>Email Details</h4>
        <Input label="Email Subject" name="subject" value={data.subject} onChange={handleChange} placeholder="Exciting news inside! ✨" required />
        <Input label="Preview Text (Optional)" name="previewText" value={data.previewText} onChange={handleChange} placeholder="A short snippet that appears in the inbox..." />
      </div>

      <div style={{ display: 'flex', gap: 'var(--space-16)' }}>
        <div style={{ flex: 1 }}>
          <Input label="Sender Name" name="senderName" value={data.senderName} onChange={handleChange} placeholder="e.g. John from Acme" required />
        </div>
        <div style={{ flex: 1 }}>
          <Input label="Sender Email" name="senderEmail" type="email" value={data.senderEmail} onChange={handleChange} placeholder="john@acme.com" required />
        </div>
      </div>
    </div>
  );
}
