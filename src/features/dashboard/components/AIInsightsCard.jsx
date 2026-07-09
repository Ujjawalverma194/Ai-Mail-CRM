import React from 'react';
import { Sparkles, Clock, Users, Zap } from 'lucide-react';
import Card from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';

export default function AIInsightsCard({ loading }) {
  if (loading) {
    return <Card style={{ height: '300px' }} className="skeleton" />;
  }

  return (
    <Card style={{ 
      padding: 'var(--space-20)', 
      background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.05), rgba(16, 185, 129, 0.05))',
      border: '1px solid rgba(37, 99, 235, 0.1)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)', marginBottom: 'var(--space-16)' }}>
        <div style={{ background: 'var(--color-primary)', color: '#fff', padding: '6px', borderRadius: '8px', display: 'flex' }}>
          <Sparkles size={16} />
        </div>
        <h3 style={{ margin: 0, fontSize: '1rem', color: 'var(--color-primary)' }}>AI Insights</h3>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
        <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
          <Clock size={18} style={{ color: 'var(--color-warning)', marginTop: '2px' }} />
          <div>
            <h4 style={{ margin: '0 0 4px 0', fontSize: '0.875rem' }}>Optimal Send Time</h4>
            <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Your audience is most active Tuesdays at 10:00 AM EST.</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
          <Users size={18} style={{ color: 'var(--color-info)', marginTop: '2px' }} />
          <div>
            <h4 style={{ margin: '0 0 4px 0', fontSize: '0.875rem' }}>Audience Suggestion</h4>
            <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--text-muted)' }}>142 users haven't opened emails in 30 days. Try a re-engagement campaign.</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
          <Zap size={18} style={{ color: 'var(--color-success)', marginTop: '2px' }} />
          <div>
            <h4 style={{ margin: '0 0 4px 0', fontSize: '0.875rem' }}>Subject Line Optimization</h4>
            <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Using emojis increases your open rate by 14% on average.</p>
          </div>
        </div>
      </div>

      <Button variant="outline" size="sm" fullWidth style={{ marginTop: 'var(--space-20)' }}>
        View All Insights
      </Button>
    </Card>
  );
}
