import React from 'react';
import Card from '../../../components/ui/Card';
import { Mail, UserPlus, FileEdit, CheckCircle2 } from 'lucide-react';

const mockActivities = [
  { id: 1, title: 'Campaign "Q3 Update" sent', time: '2 hours ago', icon: Mail, color: 'var(--color-primary)' },
  { id: 2, title: '500 new contacts imported', time: '5 hours ago', icon: UserPlus, color: 'var(--color-success)' },
  { id: 3, title: 'Template "Newsletter" updated', time: 'Yesterday', icon: FileEdit, color: 'var(--color-warning)' },
  { id: 4, title: 'Domain verified successfully', time: 'Oct 10', icon: CheckCircle2, color: 'var(--color-info)' },
];

export default function ActivityTimeline({ loading }) {
  if (loading) {
    return <Card style={{ height: '300px' }} className="skeleton" />;
  }

  return (
    <Card style={{ padding: 'var(--space-20)' }}>
      <h3 style={{ margin: '0 0 var(--space-20) 0', fontSize: '1rem' }}>Recent Activity</h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
        {mockActivities.map((activity, index) => (
          <div key={activity.id} style={{ display: 'flex', gap: 'var(--space-12)', position: 'relative' }}>
            {/* Timeline Line */}
            {index !== mockActivities.length - 1 && (
              <div style={{ 
                position: 'absolute', 
                left: '15px', 
                top: '32px', 
                bottom: '-16px', 
                width: '2px', 
                backgroundColor: 'var(--border-divider)' 
              }} />
            )}
            
            <div style={{ 
              width: '32px', 
              height: '32px', 
              borderRadius: '50%', 
              backgroundColor: 'var(--bg-main)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              border: '1px solid ' + activity.color,
              color: activity.color,
              zIndex: 1
            }}>
              <activity.icon size={14} />
            </div>
            
            <div style={{ paddingTop: '6px' }}>
              <p style={{ margin: '0 0 4px 0', fontSize: '0.875rem', fontWeight: 500 }}>{activity.title}</p>
              <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
