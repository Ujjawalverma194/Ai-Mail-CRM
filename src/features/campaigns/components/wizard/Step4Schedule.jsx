import React from 'react';
import { Calendar, Clock, Sparkles } from 'lucide-react';

export default function Step4Schedule({ data, updateData }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-20)' }}>
      <h2 style={{ margin: '0 0 var(--space-8)' }}>Schedule Delivery</h2>
      <p className="text-muted" style={{ margin: '0 0 var(--space-20)' }}>When should we send this campaign?</p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-12)' }}>
        
        <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-12)', padding: 'var(--space-16)', border: '1px solid var(--border-divider)', borderRadius: 'var(--radius-cards)', cursor: 'pointer', backgroundColor: data.scheduleType === 'now' ? 'rgba(37,99,235,0.05)' : 'var(--bg-surface)' }}>
          <input type="radio" name="scheduleType" value="now" checked={data.scheduleType === 'now'} onChange={() => updateData({ scheduleType: 'now' })} style={{ accentColor: 'var(--color-primary)' }} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontWeight: 500 }}>Send Immediately</span>
            <span className="text-muted" style={{ fontSize: '0.875rem' }}>Campaign will begin sending as soon as you hit confirm.</span>
          </div>
        </label>

        <label style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-12)', padding: 'var(--space-16)', border: '1px solid var(--border-divider)', borderRadius: 'var(--radius-cards)', cursor: 'pointer', backgroundColor: data.scheduleType === 'later' ? 'rgba(37,99,235,0.05)' : 'var(--bg-surface)' }}>
          <input type="radio" name="scheduleType" value="later" checked={data.scheduleType === 'later'} onChange={() => updateData({ scheduleType: 'later' })} style={{ accentColor: 'var(--color-primary)', marginTop: '4px' }} />
          <div style={{ display: 'flex', flexDirection: 'column', width: '100%', gap: 'var(--space-16)' }}>
            <div>
              <span style={{ fontWeight: 500, display: 'block' }}>Schedule for Later</span>
              <span className="text-muted" style={{ fontSize: '0.875rem' }}>Pick a specific date and time to start sending.</span>
            </div>
            
            {data.scheduleType === 'later' && (
              <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)', border: '1px solid var(--border-divider)', padding: 'var(--space-8) var(--space-12)', borderRadius: '4px', backgroundColor: '#fff' }}>
                  <Calendar size={16} className="text-muted" />
                  <input type="date" value={data.scheduledDate} onChange={(e) => updateData({ scheduledDate: e.target.value })} style={{ border: 'none', outline: 'none' }} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)', border: '1px solid var(--border-divider)', padding: 'var(--space-8) var(--space-12)', borderRadius: '4px', backgroundColor: '#fff' }}>
                  <Clock size={16} className="text-muted" />
                  <input type="time" value={data.scheduledTime} onChange={(e) => updateData({ scheduledTime: e.target.value })} style={{ border: 'none', outline: 'none' }} />
                </div>
              </div>
            )}
          </div>
        </label>

        <label style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-12)', padding: 'var(--space-16)', border: '1px solid var(--border-divider)', borderRadius: 'var(--radius-cards)', cursor: 'pointer', backgroundColor: data.scheduleType === 'ai' ? 'rgba(16,185,129,0.05)' : 'var(--bg-surface)', borderColor: data.scheduleType === 'ai' ? 'var(--color-success)' : 'var(--border-divider)' }}>
          <input type="radio" name="scheduleType" value="ai" checked={data.scheduleType === 'ai'} onChange={() => updateData({ scheduleType: 'ai' })} style={{ accentColor: 'var(--color-success)', marginTop: '4px' }} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontWeight: 500, display: 'flex', alignItems: 'center', gap: 'var(--space-4)', color: data.scheduleType === 'ai' ? 'var(--color-success)' : 'inherit' }}>
              <Sparkles size={16} /> Optimize Delivery (AI)
            </span>
            <span className="text-muted" style={{ fontSize: '0.875rem' }}>We will deliver the email to each contact at the time they are most likely to open based on historical data.</span>
          </div>
        </label>

      </div>
    </div>
  );
}
