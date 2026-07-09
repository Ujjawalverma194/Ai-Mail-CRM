import React from 'react';
import { Sparkles, TrendingUp, AlertTriangle, Lightbulb } from 'lucide-react';
import Card from '../../../components/ui/Card';

const iconMap = {
  positive: <TrendingUp size={16} color="var(--color-success)" />,
  warning: <AlertTriangle size={16} color="var(--color-warning)" />,
  suggestion: <Lightbulb size={16} color="var(--color-primary)" />
};

export default function AIInsightsCard({ insights }) {
  if (!insights || insights.length === 0) return null;

  return (
    <Card style={{ padding: 'var(--space-24)', height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)', marginBottom: 'var(--space-20)' }}>
        <div style={{ width: 32, height: 32, borderRadius: '8px', backgroundColor: 'rgba(139,92,246,0.1)', color: 'var(--color-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Sparkles size={16} />
        </div>
        <h3 style={{ margin: 0, fontSize: '1.125rem', color: 'var(--text-primary)' }}>AI Insights</h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
        {insights.map((insight, idx) => (
          <div key={idx} style={{ display: 'flex', gap: 'var(--space-12)', padding: 'var(--space-12)', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-cards)', border: '1px solid var(--border-divider)' }}>
            <div style={{ marginTop: '2px' }}>
              {iconMap[insight.type]}
            </div>
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              {insight.message}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}
