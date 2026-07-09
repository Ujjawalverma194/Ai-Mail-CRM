import React, { useState, useEffect } from 'react';
import { ArrowLeft, Mail, ShoppingCart, RefreshCw, Filter, Gift, Rocket, Wand2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import Button from '../../../components/ui/Button';
import { automationService } from '../services/automationService';

const iconMap = {
  Mail: <Mail size={24} />,
  ShoppingCart: <ShoppingCart size={24} />,
  RefreshCw: <RefreshCw size={24} />,
  Filter: <Filter size={24} />,
  Gift: <Gift size={24} />,
  Rocket: <Rocket size={24} />
};

export default function AutomationTemplates() {
  const navigate = useNavigate();
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const data = await automationService.getTemplates();
      setTemplates(data);
      setLoading(false);
    };
    fetch();
  }, []);

  return (
    <PageWrapper 
      title="Choose a Starting Point" 
      subtitle="Select a pre-built recipe or start from scratch."
      actions={<Button variant="ghost" iconLeft={<ArrowLeft size={16} />} onClick={() => navigate('/automations')}>Back</Button>}
    >
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--space-24)' }}>
        
        {/* Start from Scratch Card */}
        <div 
          onClick={() => navigate('/automations/create')}
          style={{ 
            backgroundColor: 'var(--bg-surface)', 
            border: '2px dashed var(--color-primary)', 
            borderRadius: 'var(--radius-cards)', 
            padding: 'var(--space-24)', 
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            transition: 'all 0.2s',
            minHeight: '200px'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(37,99,235,0.05)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-surface)'}
        >
          <div style={{ width: 48, height: 48, borderRadius: '50%', backgroundColor: 'var(--color-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--space-16)' }}>
            <Wand2 size={24} />
          </div>
          <h3 style={{ margin: '0 0 var(--space-8)' }}>Start from Scratch</h3>
          <p className="text-muted" style={{ margin: 0, fontSize: '0.875rem' }}>Build a custom workflow exactly how you want it.</p>
        </div>

        {/* Template Cards */}
        {loading ? (
          [1,2,3,4,5].map(i => <div key={i} className="skeleton" style={{ height: '200px', borderRadius: 'var(--radius-cards)' }} />)
        ) : (
          templates.map(tpl => (
            <div 
              key={tpl.id}
              onClick={() => navigate('/automations/create?template=' + tpl.id)}
              style={{ 
                backgroundColor: 'var(--bg-surface)', 
                border: '1px solid var(--border-divider)', 
                borderRadius: 'var(--radius-cards)', 
                padding: 'var(--space-24)', 
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.2s',
                minHeight: '200px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-md)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{ width: 48, height: 48, borderRadius: '8px', backgroundColor: 'rgba(37,99,235,0.1)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--space-16)' }}>
                {iconMap[tpl.icon] || <Filter size={24} />}
              </div>
              <h3 style={{ margin: '0 0 var(--space-8)' }}>{tpl.name}</h3>
              <p className="text-muted" style={{ margin: 0, fontSize: '0.875rem', flex: 1 }}>{tpl.description}</p>
            </div>
          ))
        )}

      </div>
    </PageWrapper>
  );
}
