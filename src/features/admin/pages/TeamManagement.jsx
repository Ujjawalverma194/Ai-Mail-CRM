import React, { useState, useEffect } from 'react';
import { Plus, Users } from 'lucide-react';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import Card from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import { adminService } from '../services/adminService';

export default function TeamManagement() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService.getTeams().then(res => {
      setTeams(res);
      setLoading(false);
    });
  }, []);

  return (
    <PageWrapper 
      title="Teams" 
      subtitle="Organize users into operational silos."
      actions={<Button variant="primary" iconLeft={<Plus size={16}/>}>Create Team</Button>}
    >
      
      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--space-20)' }}>
          {[1,2,3,4].map(i => <div key={i} className="skeleton" style={{ height: '150px', borderRadius: '8px' }} />)}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--space-20)' }}>
          {teams.map(team => (
            <Card key={team.id} style={{ padding: 'var(--space-24)' }} className="hover:shadow-md">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-20)' }}>
                <div>
                  <h3 style={{ margin: '0 0 4px', fontSize: '1.25rem' }}>{team.name}</h3>
                  <p className="text-muted" style={{ margin: 0, fontSize: '0.875rem' }}>Lead: {team.lead}</p>
                </div>
                <div style={{ width: 40, height: 40, borderRadius: '8px', backgroundColor: 'var(--bg-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
                  <Users size={20} />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-divider)', paddingTop: 'var(--space-16)' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{team.members} Members</span>
                <Button variant="ghost" size="sm">Manage &rarr;</Button>
              </div>
            </Card>
          ))}
        </div>
      )}

    </PageWrapper>
  );
}
