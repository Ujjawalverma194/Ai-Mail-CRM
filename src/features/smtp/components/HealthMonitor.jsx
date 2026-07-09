import React, { useState, useEffect } from 'react';
import { Server, Activity, CheckCircle, XCircle, Clock } from 'lucide-react';
import Card from '../../../components/ui/Card';

export default function HealthMonitor({ metrics }) {
  if (!metrics) return null;

  const usagePercent = (metrics.dailyUsage / metrics.dailyLimit) * 100;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-24)', marginBottom: 'var(--space-24)' }}>
      
      <Card style={{ padding: 'var(--space-20)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-16)' }}>
          <div>
            <p className="text-muted" style={{ margin: '0 0 4px', fontSize: '0.875rem' }}>Server Status</p>
            <h3 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: 'var(--color-success)', display: 'inline-block' }} />
              {metrics.serverStatus}
            </h3>
          </div>
          <div style={{ width: 40, height: 40, borderRadius: '8px', backgroundColor: 'var(--bg-main)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Server size={20} />
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          <span>Uptime: {metrics.uptime}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14}/> {metrics.latency}</span>
        </div>
      </Card>

      <Card style={{ padding: 'var(--space-20)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-16)' }}>
          <div>
            <p className="text-muted" style={{ margin: '0 0 4px', fontSize: '0.875rem' }}>Daily Quota</p>
            <h3 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--text-primary)' }}>
              {metrics.dailyUsage.toLocaleString()} <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>/ {metrics.dailyLimit.toLocaleString()}</span>
            </h3>
          </div>
          <div style={{ width: 40, height: 40, borderRadius: '8px', backgroundColor: 'var(--bg-main)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Activity size={20} />
          </div>
        </div>
        
        <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--bg-main)', borderRadius: '3px', overflow: 'hidden' }}>
          <div style={{ width: `${usagePercent}%`, height: '100%', backgroundColor: usagePercent > 90 ? 'var(--color-danger)' : 'var(--color-primary)', borderRadius: '3px' }} />
        </div>
      </Card>

      <Card style={{ padding: 'var(--space-20)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-16)' }}>
          <div>
            <p className="text-muted" style={{ margin: '0 0 4px', fontSize: '0.875rem' }}>Delivery Rate</p>
            <h3 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--text-primary)' }}>{metrics.deliveryRate}%</h3>
          </div>
          <div style={{ width: 40, height: 40, borderRadius: '8px', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--color-success)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <CheckCircle size={20} />
          </div>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem' }}>
          <span className="text-muted">Bounce Rate</span>
          <span style={{ color: 'var(--color-danger)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <XCircle size={14} /> {metrics.bounceRate}%
          </span>
        </div>
      </Card>

    </div>
  );
}
