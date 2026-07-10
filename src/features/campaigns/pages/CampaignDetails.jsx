import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, Mail, MousePointerClick, CalendarClock, ExternalLink, Check } from 'lucide-react';
import { campaignService } from '../services/campaignService';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import Card from '../../../components/ui/Card';
import Badge from '../../../components/ui/Badge';
import Button from '../../../components/ui/Button';

export default function CampaignDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [campaign, setCampaign] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCampaign = async () => {
      try {
        const data = await campaignService.getCampaignById(id);
        setCampaign(data);
      } catch (err) {
        navigate('/campaigns');
      } finally {
        setLoading(false);
      }
    };
    fetchCampaign();
  }, [id, navigate]);

  if (loading) {
    return (
      <PageWrapper title="Loading..." actions={<Button variant="ghost" onClick={() => navigate('/campaigns')}>Back</Button>}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }}>
          <div style={{ display: 'flex', gap: 'var(--space-24)' }}>
            <Card className="skeleton" style={{ flex: 1, height: '120px' }} />
            <Card className="skeleton" style={{ flex: 1, height: '120px' }} />
            <Card className="skeleton" style={{ flex: 1, height: '120px' }} />
            <Card className="skeleton" style={{ flex: 1, height: '120px' }} />
          </div>
          <Card className="skeleton" style={{ height: '400px' }} />
        </div>
      </PageWrapper>
    );
  }

  if (!campaign) return null;

  return (
    <PageWrapper 
      title={campaign.name}
      subtitle={"Subject: " + campaign.subject}
      actions={
        <div style={{ display: 'flex', gap: 'var(--space-12)', alignItems: 'center' }}>
          <Badge variant={campaign.status === 'Completed' ? 'success' : campaign.status === 'Running' ? 'info' : 'warning'}>
            {campaign.status}
          </Badge>
          <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border-divider)', margin: '0 var(--space-8)' }}></div>
          <Button variant="ghost" iconLeft={<ArrowLeft size={16} />} onClick={() => navigate('/campaigns')}>Back to Campaigns</Button>
          <Button variant="outline" iconLeft={<ExternalLink size={16} />}>View Report</Button>
        </div>
      }
    >
      
      {/* Top Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-24)', marginBottom: 'var(--space-24)' }}>
        
        <Card style={{ padding: 'var(--space-20)', display: 'flex', alignItems: 'center', gap: 'var(--space-16)' }}>
          <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-buttons)', backgroundColor: 'rgba(37,99,235,0.1)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Users size={24} />
          </div>
          <div>
            <p className="text-muted" style={{ margin: '0 0 4px', fontSize: '0.875rem' }}>Audience Size</p>
            <h3 style={{ margin: 0 }}>{campaign.audienceSize.toLocaleString()}</h3>
          </div>
        </Card>

        <Card style={{ padding: 'var(--space-20)', display: 'flex', alignItems: 'center', gap: 'var(--space-16)' }}>
          <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-buttons)', backgroundColor: 'rgba(16,185,129,0.1)', color: 'var(--color-success)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Mail size={24} />
          </div>
          <div>
            <p className="text-muted" style={{ margin: '0 0 4px', fontSize: '0.875rem' }}>Emails Sent</p>
            <h3 style={{ margin: 0 }}>{campaign.emailsSent.toLocaleString()}</h3>
          </div>
        </Card>

        <Card style={{ padding: 'var(--space-20)', display: 'flex', alignItems: 'center', gap: 'var(--space-16)' }}>
          <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-buttons)', backgroundColor: 'rgba(139,92,246,0.1)', color: 'var(--color-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ExternalLink size={24} />
          </div>
          <div>
            <p className="text-muted" style={{ margin: '0 0 4px', fontSize: '0.875rem' }}>Open Rate</p>
            <h3 style={{ margin: 0 }}>{campaign.openRate}%</h3>
          </div>
        </Card>

        <Card style={{ padding: 'var(--space-20)', display: 'flex', alignItems: 'center', gap: 'var(--space-16)' }}>
          <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-buttons)', backgroundColor: 'rgba(245,158,11,0.1)', color: 'var(--color-warning)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <MousePointerClick size={24} />
          </div>
          <div>
            <p className="text-muted" style={{ margin: '0 0 4px', fontSize: '0.875rem' }}>Click Rate</p>
            <h3 style={{ margin: 0 }}>{campaign.clickRate}%</h3>
          </div>
        </Card>

      </div>

      {/* Main Content Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-24)' }}>
        
        {/* Left Col: Email Preview */}
        <Card style={{ padding: 'var(--space-24)' }}>
          <h3 style={{ margin: '0 0 var(--space-20)' }}>Email Snapshot</h3>
          <div style={{ height: '400px', backgroundColor: '#f3f4f6', borderRadius: 'var(--radius-cards)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center', color: '#6b7280' }}>
              <Mail size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
              <p>Email preview rendering...</p>
            </div>
          </div>
        </Card>

        {/* Right Col: Timeline */}
        <Card style={{ padding: 'var(--space-24)' }}>
          <h3 style={{ margin: '0 0 var(--space-20)' }}>Delivery Timeline</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }}>
            
            <div style={{ display: 'flex', gap: 'var(--space-16)' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--bg-main)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <CalendarClock size={16} />
              </div>
              <div>
                <h4 style={{ margin: '0 0 4px', fontSize: '0.875rem' }}>Campaign Created</h4>
                <p className="text-muted" style={{ margin: 0, fontSize: '0.8125rem' }}>By {campaign.owner} on {new Date(campaign.createdAt).toLocaleDateString()}</p>
              </div>
            </div>

            {campaign.scheduledDate && (
              <div style={{ display: 'flex', gap: 'var(--space-16)' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(37,99,235,0.1)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <CalendarClock size={16} />
                </div>
                <div>
                  <h4 style={{ margin: '0 0 4px', fontSize: '0.875rem' }}>Scheduled for Delivery</h4>
                  <p className="text-muted" style={{ margin: 0, fontSize: '0.8125rem' }}>{new Date(campaign.scheduledDate).toLocaleString()}</p>
                </div>
              </div>
            )}

            {(campaign.status === 'Completed' || campaign.status === 'Running') && (
              <div style={{ display: 'flex', gap: 'var(--space-16)' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(16,185,129,0.1)', color: 'var(--color-success)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Check size={16} />
                </div>
                <div>
                  <h4 style={{ margin: '0 0 4px', fontSize: '0.875rem' }}>Processing Delivery</h4>
                  <p className="text-muted" style={{ margin: 0, fontSize: '0.8125rem' }}>Sending to {campaign.audience}</p>
                </div>
              </div>
            )}

          </div>
        </Card>

      </div>
    </PageWrapper>
  );
}
