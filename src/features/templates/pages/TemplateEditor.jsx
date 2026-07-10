import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Monitor, Tablet, Smartphone, Save, Eye, MoreVertical, LayoutTemplate } from 'lucide-react';
import { toast } from 'react-toastify';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { templateService } from '../services/templateService';

export default function TemplateEditor() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const isCreating = location.pathname.includes('create') || !id;

  const [loading, setLoading] = useState(!isCreating);
  const [saving, setSaving] = useState(false);
  
  // Editor State
  const [device, setDevice] = useState('desktop'); // desktop, tablet, mobile
  const [template, setTemplate] = useState({
    name: 'Untitled Template',
    category: 'Newsletter',
    subject: '',
    previewText: ''
  });

  useEffect(() => {
    if (!isCreating && id) {
      const fetchTemplate = async () => {
        try {
          const data = await templateService.getTemplateById(id);
          setTemplate(data);
        } catch (err) {
          toast.error('Template not found');
          navigate('/templates');
        } finally {
          setLoading(false);
        }
      };
      fetchTemplate();
    }
  }, [id, isCreating, navigate]);

  const handleChange = (e) => setTemplate({ ...template, [e.target.name]: e.target.value });

  const handleSave = async () => {
    setSaving(true);
    try {
      if (isCreating) {
        await templateService.createTemplate(template);
      } else {
        await templateService.updateTemplate(id, template);
      }
      toast.success('Template saved successfully!');
      navigate('/templates');
    } catch (error) {
      toast.error(error?.message || 'Failed to save template');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div style={{ padding: 'var(--space-48)', textAlign: 'center' }}>Loading editor...</div>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: 'var(--bg-main)' }}>
      
      {/* Editor Navbar */}
      <div style={{ height: '60px', backgroundColor: 'var(--bg-surface)', borderBottom: '1px solid var(--border-divider)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 var(--space-20)' }}>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-16)' }}>
          <Button variant="ghost" iconLeft={<ArrowLeft size={16} />} onClick={() => navigate('/templates')}>Back</Button>
          <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border-divider)' }}></div>
          <input 
            type="text" 
            name="name"
            value={template.name} 
            onChange={handleChange}
            style={{ border: 'none', outline: 'none', fontSize: '1rem', fontWeight: 500, backgroundColor: 'transparent', width: '250px' }}
          />
        </div>

        {/* Device Switcher */}
        <div style={{ display: 'flex', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-divider)', borderRadius: 'var(--radius-buttons)', padding: '2px' }}>
          <button onClick={() => setDevice('desktop')} style={{ padding: '6px 16px', borderRadius: '4px', border: 'none', cursor: 'pointer', backgroundColor: device === 'desktop' ? 'var(--bg-surface)' : 'transparent', color: device === 'desktop' ? 'var(--text-primary)' : 'var(--text-muted)', boxShadow: device === 'desktop' ? 'var(--shadow-sm)' : 'none' }}>
            <Monitor size={16} />
          </button>
          <button onClick={() => setDevice('tablet')} style={{ padding: '6px 16px', borderRadius: '4px', border: 'none', cursor: 'pointer', backgroundColor: device === 'tablet' ? 'var(--bg-surface)' : 'transparent', color: device === 'tablet' ? 'var(--text-primary)' : 'var(--text-muted)', boxShadow: device === 'tablet' ? 'var(--shadow-sm)' : 'none' }}>
            <Tablet size={16} />
          </button>
          <button onClick={() => setDevice('mobile')} style={{ padding: '6px 16px', borderRadius: '4px', border: 'none', cursor: 'pointer', backgroundColor: device === 'mobile' ? 'var(--bg-surface)' : 'transparent', color: device === 'mobile' ? 'var(--text-primary)' : 'var(--text-muted)', boxShadow: device === 'mobile' ? 'var(--shadow-sm)' : 'none' }}>
            <Smartphone size={16} />
          </button>
        </div>

        <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
          <Button variant="outline" iconLeft={<Eye size={16} />}>Preview</Button>
          <Button variant="primary" iconLeft={<Save size={16} />} onClick={handleSave} loading={saving}>
            {isCreating ? 'Create Template' : 'Save Changes'}
          </Button>
          <Button variant="ghost"><MoreVertical size={16} /></Button>
        </div>

      </div>

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        
        {/* Left Settings Sidebar */}
        <div style={{ width: '300px', backgroundColor: 'var(--bg-surface)', borderRight: '1px solid var(--border-divider)', padding: 'var(--space-20)', overflowY: 'auto' }}>
          <h3 style={{ margin: '0 0 var(--space-20)', fontSize: '1rem' }}>Template Settings</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
            <Input label="Subject Line" name="subject" value={template.subject || ''} onChange={handleChange} placeholder="Enter subject line..." />
            <Input label="Preview Text" name="previewText" value={template.previewText || ''} onChange={handleChange} placeholder="Enter preview text..." />
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Category</label>
              <select 
                name="category"
                value={template.category}
                onChange={handleChange}
                style={{ padding: '8px 12px', borderRadius: 'var(--radius-buttons)', border: '1px solid var(--border-divider)', backgroundColor: 'var(--bg-surface)', outline: 'none' }}
              >
                <option value="Welcome Email">Welcome Email</option>
                <option value="Newsletter">Newsletter</option>
                <option value="Promotional">Promotional</option>
                <option value="Transactional">Transactional</option>
              </select>
            </div>
          </div>
          
          <hr style={{ margin: 'var(--space-24) 0', border: 'none', borderTop: '1px solid var(--border-divider)' }} />
          
          <h3 style={{ margin: '0 0 var(--space-20)', fontSize: '1rem' }}>Content Blocks</h3>
          <p className="text-muted" style={{ fontSize: '0.875rem', margin: '0 0 var(--space-16)' }}>Drag and drop elements (Placeholder)</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-12)' }}>
            {['Text', 'Image', 'Button', 'Divider', 'Spacer', 'Social'].map(block => (
              <div key={block} style={{ padding: 'var(--space-16)', border: '1px dashed var(--border-divider)', borderRadius: 'var(--radius-cards)', textAlign: 'center', fontSize: '0.875rem', cursor: 'grab', backgroundColor: 'var(--bg-main)' }}>
                {block}
              </div>
            ))}
          </div>

        </div>

        {/* Center Canvas */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-32)', overflowY: 'auto' }}>
          
          <div style={{ 
            width: device === 'mobile' ? '375px' : device === 'tablet' ? '768px' : '100%', 
            maxWidth: '800px',
            height: '100%',
            backgroundColor: '#fff',
            border: '1px solid var(--border-divider)',
            borderRadius: device === 'desktop' ? 'var(--radius-cards)' : '32px',
            boxShadow: 'var(--shadow-md)',
            transition: 'width 0.3s ease',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-muted)'
          }}>
            <LayoutTemplate size={64} style={{ opacity: 0.2, marginBottom: 'var(--space-16)' }} />
            <p>Visual Email Canvas Placeholder</p>
            <p style={{ fontSize: '0.875rem' }}>Current Mode: <strong>{device}</strong></p>
          </div>

        </div>
      </div>
    </div>
  );
}
