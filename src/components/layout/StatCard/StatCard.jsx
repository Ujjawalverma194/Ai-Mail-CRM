import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import Card from '../../ui/Card';
import './StatCard.css';

const StatCard = ({ title, value, icon: Icon, trend, trendValue, colorClass = "text-primary", loading = false }) => {
  if (loading) {
    return (
      <Card className="stat-card skeleton-container">
        <div className="skeleton skeleton-icon" />
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-value" />
      </Card>
    );
  }

  return (
    <Card className="stat-card">
      <div className="stat-header">
        <span className="stat-title text-muted">{title}</span>
        <div className={"stat-icon-wrapper " + colorClass + "-bg"}>
          {Icon && <Icon size={20} className={colorClass} />}
        </div>
      </div>
      
      <div className="stat-content">
        <h3 className="stat-value">{value}</h3>
      </div>
      
      {trendValue && (
        <div className="stat-footer">
          <span className={"stat-trend " + (trend === 'up' ? 'trend-up' : 'trend-down')}>
            {trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {trendValue}
          </span>
          <span className="stat-trend-text text-muted">vs last month</span>
        </div>
      )}
    </Card>
  );
};

export default StatCard;
