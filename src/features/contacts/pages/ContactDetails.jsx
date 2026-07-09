import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Mail, Phone, Building, Tag as TagIcon, Clock, ArrowLeft, Send } from 'lucide-react';
import { contactService } from '../services/contactService';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import Card from '../../../components/ui/Card';
import Badge from '../../../components/ui/Badge';
import Button from '../../../components/ui/Button';

export default function ContactDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const data = await contactService.getContactById(id);
        setContact(data);
      } catch (err) {
        navigate('/contacts');
      } finally {
        setLoading(false);
      }
    };
    fetchContact();
  }, [id, navigate]);

  if (loading) {
    return (
      <PageWrapper title="Loading..." actions={<Button variant="ghost" iconLeft={<ArrowLeft size={16} />} onClick={() => navigate('/contacts')}>Back</Button>}>
        <div style={{ display: 'flex', gap: 'var(--space-24)' }}>
          <Card className="skeleton" style={{ flex: 1, height: '400px' }} />
          <Card className="skeleton" style={{ flex: 2, height: '400px' }} />
        </div>
      </PageWrapper>
    );
  }

  if (!contact) return null;

  return (
    <PageWrapper 
      title={contact.name}
      subtitle={"Added on " + contact.createdAt}
      actions={
        <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
          <Button variant="ghost" iconLeft={<ArrowLeft size={16} />} onClick={() => navigate('/contacts')}>Back</Button>
          <Button variant="primary" iconLeft={<Send size={16} />}>Send Email</Button>
        </div>
      }
    >
      <div style={{ display: 'flex', gap: 'var(--space-24)', flexWrap: 'wrap' }}>
        
        {/* Left Column: Profile Card */}
        <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }}>
          <Card style={{ padding: 'var(--space-24)', textAlign: 'center' }}>
            <img 
              src={contact.avatar} 
              alt={contact.name} 
              style={{ width: '96px', height: '96px', borderRadius: '50%', marginBottom: 'var(--space-16)', border: '2px solid var(--border-divider)' }} 
            />
            <h2 style={{ margin: '0 0 var(--space-4)', fontSize: '1.25rem' }}>{contact.name}</h2>
            <p className="text-muted" style={{ margin: '0 0 var(--space-16)', fontSize: '0.875rem' }}>{contact.jobTitle}</p>
            
            <Badge variant={contact.status === 'Active' ? 'success' : 'default'}>{contact.status}</Badge>

            <div style={{ marginTop: 'var(--space-24)', display: 'flex', flexDirection: 'column', gap: 'var(--space-16)', textAlign: 'left' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-12)' }}>
                <Mail size={16} className="text-muted" />
                <span style={{ fontSize: '0.875rem' }}>{contact.email}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-12)' }}>
                <Phone size={16} className="text-muted" />
                <span style={{ fontSize: '0.875rem' }}>{contact.phone}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-12)' }}>
                <Building size={16} className="text-muted" />
                <span style={{ fontSize: '0.875rem' }}>{contact.company}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-12)' }}>
                <TagIcon size={16} className="text-muted" />
                <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                  {contact.tags.map((tag, i) => (
                    <span key={i} style={{ fontSize: '0.75rem', padding: '2px 6px', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-divider)', borderRadius: '4px', color: 'var(--text-secondary)' }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: History */}
        <div style={{ flex: '2 1 500px', display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }}>
          <Card style={{ padding: 'var(--space-24)' }}>
            <h3 style={{ margin: '0 0 var(--space-20)', fontSize: '1.125rem' }}>Recent Communication</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
              {/* Mock Timeline item */}
              <div style={{ display: 'flex', gap: 'var(--space-16)' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(37,99,235,0.1)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Send size={14} />
                </div>
                <div>
                  <h4 style={{ margin: '0 0 var(--space-4)', fontSize: '0.875rem' }}>Sent Campaign "Q3 Product Update"</h4>
                  <p className="text-muted" style={{ margin: 0, fontSize: '0.8125rem' }}>Oct 12, 10:24 AM • Opened</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: 'var(--space-16)' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(16,185,129,0.1)', color: 'var(--color-success)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Mail size={14} />
                </div>
                <div>
                  <h4 style={{ margin: '0 0 var(--space-4)', fontSize: '0.875rem' }}>Replied to "Welcome Series"</h4>
                  <p className="text-muted" style={{ margin: 0, fontSize: '0.8125rem' }}>Sep 28, 2:15 PM</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 'var(--space-16)' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--bg-main)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Clock size={14} />
                </div>
                <div>
                  <h4 style={{ margin: '0 0 var(--space-4)', fontSize: '0.875rem' }}>Contact Added</h4>
                  <p className="text-muted" style={{ margin: 0, fontSize: '0.8125rem' }}>{contact.createdAt}</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

      </div>
    </PageWrapper>
  );
}
