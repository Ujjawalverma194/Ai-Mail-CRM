import React, { useState } from 'react';
import { ArrowLeft, Save, Download, Share2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Button from '../../../components/ui/Button';
import ConfigurationPanel from '../components/builder/ConfigurationPanel';
import ReportPreview from '../components/builder/ReportPreview';
import { reportService } from '../services/reportService';

export default function ReportBuilder() {
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);
  const [reportName, setReportName] = useState('Untitled Report');
  
  // Master config state passed to children
  const [config, setConfig] = useState({
    dataSource: 'campaigns',
    dateRange: '30d',
    type: 'bar',
  });

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await reportService.createReport({
        name: reportName,
        type: String(config?.dataSource || 'campaigns').toUpperCase(),
        ...config,
      });
      toast.success('Report saved successfully');
      navigate('/reports');
    } catch (error) {
      toast.error(error?.message || 'Failed to save report');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
      
      {/* Top Navbar */}
      <div style={{ height: '60px', backgroundColor: 'var(--bg-surface)', borderBottom: '1px solid var(--border-divider)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 var(--space-20)', zIndex: 10 }}>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-16)' }}>
          <Button variant="ghost" iconLeft={<ArrowLeft size={16} />} onClick={() => navigate('/reports')}>Exit</Button>
          <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border-divider)' }}></div>
          <input 
            type="text" 
            value={reportName} 
            onChange={(e) => setReportName(e.target.value)}
            style={{ border: 'none', outline: 'none', fontSize: '1rem', fontWeight: 500, backgroundColor: 'transparent', width: '300px' }}
          />
        </div>

        <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
          <Button variant="ghost" iconLeft={<Share2 size={16} />}>Share</Button>
          <Button variant="outline" iconLeft={<Download size={16} />}>Export</Button>
          <Button variant="primary" iconLeft={<Save size={16} />} onClick={handleSave} loading={isSaving}>Save Report</Button>
        </div>
      </div>

      {/* Main Split Layout */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <ConfigurationPanel config={config} setConfig={setConfig} />
        <ReportPreview config={config} />
      </div>

    </div>
  );
}
