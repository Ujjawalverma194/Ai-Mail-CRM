import React, { useState } from 'react';
import Card from '../../../../components/ui/Card';
import Input from '../../../../components/ui/Input';
import Button from '../../../../components/ui/Button';
import { Play, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

export default function CampaignFormPanel({ formData, setFormData, onRunPrediction, loading }) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleAIOptimize = (field) => {
    if (field === 'subject') {
      setFormData(prev => ({ ...prev, subject: (prev.subject || 'Special Offer') + ' - Handpicked for You' }));
    } else if (field === 'content') {
      setFormData(prev => ({ ...prev, content: 'We are thrilled to share our latest updates. Enjoy this exclusive content tailored just for you, completely optimized for deliverability and engagement.' }));
    }
  };

  return (
    <div style={{ flex: '1 1 300px', maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: 'var(--space-16)', borderRight: '1px solid var(--border-divider)', padding: 'var(--space-20)', overflowY: 'auto', backgroundColor: 'var(--bg-surface)' }}>
      
      <div style={{ marginBottom: 'var(--space-12)' }}>
        <h2 style={{ fontSize: '1.25rem', margin: '0 0 4px', fontWeight: 700, color: 'var(--text-primary)' }}>Campaign Config</h2>
        <p className="text-muted" style={{ fontSize: '0.875rem', margin: 0 }}>Input details to predict inbox placement.</p>
      </div>

      <Card style={{ padding: 'var(--space-16)', display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
        <Input 
          label="Sender Name" 
          name="fromName"
          placeholder="e.g. John from Acme" 
          value={formData.fromName}
          onChange={handleChange}
        />
        <Input 
          label="Sender Domain" 
          name="fromDomain"
          placeholder="e.g. acmecorp.com" 
          value={formData.fromDomain}
          onChange={handleChange}
        />
      </Card>

      <Card style={{ padding: 'var(--space-16)', display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4px' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Subject Line</span>
            <button onClick={() => handleAIOptimize('subject')} style={{ background: 'none', border: 'none', color: 'var(--color-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', fontWeight: 600 }}>
              <Sparkles size={12} /> AI Optimize
            </button>
          </div>
          <Input 
            name="subject"
            placeholder="e.g. Your Weekly Digest" 
            value={formData.subject}
            onChange={handleChange}
          />
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Email Content</label>
            <button onClick={() => handleAIOptimize('content')} style={{ background: 'none', border: 'none', color: 'var(--color-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', fontWeight: 600 }}>
              <Sparkles size={12} /> AI Rewrite
            </button>
          </div>
          <textarea 
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="Paste your email copy here..."
            style={{ 
              width: '100%', minHeight: '150px', padding: '10px 12px', 
              borderRadius: 'var(--radius-buttons)', border: '1px solid var(--border-input)', 
              outline: 'none', backgroundColor: 'var(--bg-main)', color: 'var(--text-primary)',
              resize: 'vertical', fontFamily: 'inherit'
            }}
          />
        </div>
      </Card>

      <Card style={{ padding: 'var(--space-16)' }}>
        <div 
          onClick={() => setShowAdvanced(!showAdvanced)} 
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', userSelect: 'none' }}
        >
          <span style={{ fontSize: '0.9375rem', fontWeight: 500 }}>Advanced Settings</span>
          {showAdvanced ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
        
        {showAdvanced && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)', marginTop: 'var(--space-16)', paddingTop: 'var(--space-16)', borderTop: '1px solid var(--border-divider)' }}>
            <Input 
              label="Target Audience Size" 
              name="audienceSize"
              type="number"
              placeholder="e.g. 50000" 
              onChange={handleChange}
            />
            <div>
              <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Industry</label>
              <select 
                style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-input)', backgroundColor: 'var(--bg-main)', color: 'var(--text-primary)', marginTop: '4px' }}
              >
                <option value="ecommerce">E-commerce</option>
                <option value="saas">SaaS / B2B</option>
                <option value="newsletter">Newsletter</option>
              </select>
            </div>
          </div>
        )}
      </Card>

      <Button 
        variant="primary" 
        onClick={onRunPrediction} 
        loading={loading}
        iconLeft={<Play size={16} />}
        style={{ marginTop: 'auto' }}
      >
        Run Deliverability Test
      </Button>

    </div>
  );
}
