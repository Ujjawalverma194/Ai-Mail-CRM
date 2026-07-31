import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, ShieldCheck, MailCheck, Rocket, Brain, Activity, Target } from 'lucide-react';
import { toast } from 'react-toastify';
import { mockCampaignBuilderService } from '../services/mockCampaignBuilderService';

export default function CampaignOrchestratorPanel({ readiness }) {
  if (!readiness) return null;

  const handleApplyRec = async (id) => {
    try {
      await mockCampaignBuilderService.applyRecommendation(id);
      toast.success("AI Recommendation applied successfully.");
    } catch (e) {
      toast.error("Failed to apply recommendation.");
    }
  };

  const getReadinessColor = (score) => {
    if (score >= 90) return 'var(--color-success)';
    if (score >= 70) return '#F59E0B'; // Warning
    return 'var(--color-danger)';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '20px' }}>
      
      {/* Overall Readiness Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: `4px solid ${getReadinessColor(readiness.overallReadiness)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--text-primary)' }}>
          {readiness.overallReadiness}
        </div>
        <div>
          <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)' }}>Orchestrator</h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{readiness.launchConfidence}</p>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingRight: '4px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* Forecast Section */}
        <div>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <TrendingUp size={16} color="var(--color-primary)" /> Estimated Success
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <div style={{ background: 'var(--bg-surface)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Open Rate</div>
              <div style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)' }}>{readiness.forecast.openRate}</div>
            </div>
            <div style={{ background: 'var(--bg-surface)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>CTR</div>
              <div style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)' }}>{readiness.forecast.ctr}</div>
            </div>
            <div style={{ background: 'var(--bg-surface)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Conversions</div>
              <div style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)' }}>{readiness.forecast.conversions}</div>
            </div>
            <div style={{ background: 'var(--bg-surface)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Revenue Est.</div>
              <div style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)' }}>{readiness.forecast.revenueEstimate}</div>
            </div>
          </div>
        </div>

        {/* Infrastructure Status */}
        <div>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Activity size={16} color="var(--color-primary)" /> Telemetry Summary
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem' }}>
              <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}><ShieldCheck size={14}/> Compliance</span>
              <span style={{ fontWeight: 500, color: 'var(--color-success)' }}>{readiness.infrastructure.complianceScore}/100</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem' }}>
              <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}><MailCheck size={14}/> Deliverability</span>
              <span style={{ fontWeight: 500, color: 'var(--color-success)' }}>{readiness.infrastructure.deliverabilityScore}/100</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem' }}>
              <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}><Target size={14}/> Audience Quality</span>
              <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{readiness.infrastructure.audienceQuality}</span>
            </div>
          </div>
        </div>

        {/* AI Recommendations */}
        <div>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Brain size={16} color="var(--color-primary)" /> AI Recommendations
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {readiness.recommendations.map((rec, i) => (
              <motion.div 
                key={rec.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                style={{ background: 'var(--color-primary-light)', border: '1px solid var(--color-primary)', borderRadius: '8px', padding: '12px' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                  <h4 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-primary)', margin: 0 }}>{rec.title}</h4>
                  <span style={{ fontSize: '0.65rem', padding: '2px 6px', borderRadius: '4px', background: rec.priority === 'High' ? 'var(--color-danger)' : 'var(--color-primary)', color: 'white', fontWeight: 600 }}>{rec.priority}</span>
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: '0 0 8px 0', lineHeight: 1.4 }}>{rec.description}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-success)' }}>{rec.impact}</span>
                  <button 
                    onClick={() => handleApplyRec(rec.id)}
                    style={{ background: 'var(--color-primary)', color: 'white', border: 'none', borderRadius: '4px', padding: '4px 12px', fontSize: '0.75rem', fontWeight: 500, cursor: 'pointer' }}
                  >
                    Apply
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* Global Actions */}
      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
        <button style={{ width: '100%', padding: '12px', background: 'var(--color-primary)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(var(--primary-color-rgb), 0.3)' }}>
          <Rocket size={18} /> Schedule Campaign
        </button>
      </div>

    </div>
  );
}
