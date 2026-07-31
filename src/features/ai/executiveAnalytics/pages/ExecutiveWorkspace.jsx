import React, { useState, useEffect } from 'react';
import { BarChart4, ChevronRight, Loader2, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import ExecutiveNavigatorPanel from '../components/ExecutiveNavigatorPanel';
import ExecutiveDashboard from '../components/ExecutiveDashboard';
import AIExecutiveAdvisor from '../components/AIExecutiveAdvisor';
import { mockExecutiveService } from '../services/mockExecutiveService';

export default function ExecutiveWorkspace() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [copilotData, setCopilotData] = useState(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [workspace, copilot] = await Promise.all([
          mockExecutiveService.getWorkspaceData(),
          mockExecutiveService.getCopilotData()
        ]);
        setData(workspace);
        setCopilotData(copilot);
      } catch (err) {
        console.error("Failed to load executive data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '16px' }}>
        <Loader2 size={48} color="var(--color-primary)" className="spin" />
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-primary)' }}>Loading Command Center...</h2>
      </div>
    );
  }

  // Premium Empty State
  if (!hasStarted) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', background: 'var(--bg-main)', padding: '24px' }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ maxWidth: '640px', width: '100%', background: 'var(--bg-surface)', padding: '48px', borderRadius: '24px', textAlign: 'center', boxShadow: 'var(--shadow)', border: '1px solid var(--border-color)' }}
        >
          <div style={{ width: '80px', height: '80px', borderRadius: '24px', background: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px auto' }}>
            <BarChart4 size={40} color="var(--color-primary)" />
          </div>
          <h1 style={{ 
            fontSize: '2.5rem', 
            fontWeight: 800, 
            background: 'linear-gradient(135deg, var(--text-primary) 0%, var(--color-primary) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '16px' 
          }}>
            Executive Intelligence
          </h1>
          <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', marginBottom: '32px', lineHeight: 1.6 }}>
            Access the flagship enterprise command center. Unify predictive analytics, strategic AI recommendations, and board-ready reporting across all your AI modules.
          </p>
          <button 
            onClick={() => setHasStarted(true)}
            style={{ padding: '16px 32px', background: 'var(--color-primary)', color: 'white', border: 'none', borderRadius: '12px', fontSize: '1.125rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', margin: '0 auto', transition: 'transform 0.2s', boxShadow: '0 10px 30px rgba(var(--color-primary-rgb), 0.3)' }}
            onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <Play size={20} fill="currentColor" /> Enter Command Center
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden', background: 'var(--bg-main)' }}>
      
      {/* Left Panel: Executive Navigator */}
      <div style={{ width: '280px', borderRight: '1px solid var(--border-color)', background: 'var(--bg-surface)', padding: '24px', overflowY: 'auto', flexShrink: 0 }}>
        <ExecutiveNavigatorPanel data={data} />
      </div>

      {/* Center Panel: Executive Dashboard */}
      <div style={{ flex: 1, overflowY: 'auto', background: 'var(--bg-main)' }}>
        <ExecutiveDashboard data={data} />
      </div>

      {/* Right Panel: Executive AI Advisor */}
      <div style={{ width: '320px', borderLeft: '1px solid var(--border-color)', background: 'var(--bg-surface)', padding: '24px', overflowY: 'auto', flexShrink: 0 }}>
        <AIExecutiveAdvisor copilotData={copilotData} />
      </div>

    </div>
  );
}
