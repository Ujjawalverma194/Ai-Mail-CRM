import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import Button from '../../../components/ui/Button';

// Dashboard Sub-components
import DashboardKPIs from '../components/DashboardKPIs';
import DashboardCharts from '../components/DashboardCharts';
import RecentCampaignsTable from '../components/RecentCampaignsTable';
import AIInsightsCard from '../components/AIInsightsCard';
import ActivityTimeline from '../components/ActivityTimeline';

import './Dashboard.css';

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate API fetch for dashboard data
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <PageWrapper 
      title="Overview" 
      subtitle="Welcome back, John. Here's what's happening today."
      actions={
        <Button variant="primary" iconLeft={<Plus size={16} />} onClick={() => navigate('/campaigns/create')}>
          Create Campaign
        </Button>
      }
    >
      <motion.div 
        className="dashboard-grid"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Top Row: KPIs */}
        <div className="dashboard-section-full">
          <DashboardKPIs loading={loading} />
        </div>

        {/* Middle Row: Charts */}
        <div className="dashboard-section-full">
          <DashboardCharts loading={loading} />
        </div>

        {/* Bottom Row: Complex Grid (Table + Sidebar) */}
        <div className="dashboard-bottom-grid">
          <div className="dashboard-main-column">
            <RecentCampaignsTable loading={loading} />
          </div>
          
          <div className="dashboard-side-column">
            <AIInsightsCard loading={loading} />
            <ActivityTimeline loading={loading} />
          </div>
        </div>
      </motion.div>
    </PageWrapper>
  );
}
