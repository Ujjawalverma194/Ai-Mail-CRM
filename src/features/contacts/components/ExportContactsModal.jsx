import React, { useState } from 'react';
import Modal from '../../../components/overlays/Modal';
import Button from '../../../components/ui/Button';
import { DownloadCloud } from 'lucide-react';
import { toast } from 'react-toastify';

export default function ExportContactsModal({ isOpen, onClose, selectedCount, totalCount }) {
  const [loading, setLoading] = useState(false);
  const [exportType, setExportType] = useState('all'); // 'all' or 'selected'
  const [format, setFormat] = useState('csv'); // 'csv' or 'excel'

  const handleExport = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const count = exportType === 'selected' ? selectedCount : totalCount;
      toast.success("Successfully exported " + count + " contacts as " + format.toUpperCase());
      onClose();
    }, 1500);
  };

  const footer = (
    <>
      <Button variant="ghost" onClick={onClose} disabled={loading}>Cancel</Button>
      <Button variant="primary" onClick={handleExport} loading={loading} iconLeft={<DownloadCloud size={16} />}>
        Export Data
      </Button>
    </>
  );

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title="Export Contacts"
      footer={footer}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-20)' }}>
        
        <div>
          <h4 style={{ margin: '0 0 var(--space-12)' }}>Export Scope</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)', cursor: 'pointer' }}>
              <input 
                type="radio" 
                name="exportType" 
                value="all" 
                checked={exportType === 'all'} 
                onChange={() => setExportType('all')} 
                style={{ accentColor: 'var(--color-primary)' }}
              />
              All Contacts ({totalCount})
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)', cursor: selectedCount === 0 ? 'not-allowed' : 'pointer', opacity: selectedCount === 0 ? 0.5 : 1 }}>
              <input 
                type="radio" 
                name="exportType" 
                value="selected" 
                checked={exportType === 'selected'} 
                onChange={() => setExportType('selected')}
                disabled={selectedCount === 0}
                style={{ accentColor: 'var(--color-primary)' }}
              />
              Selected Contacts ({selectedCount})
            </label>
          </div>
        </div>

        <div>
          <h4 style={{ margin: '0 0 var(--space-12)' }}>File Format</h4>
          <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
            <Button 
              variant={format === 'csv' ? 'primary' : 'outline'} 
              size="sm" 
              onClick={() => setFormat('csv')}
            >
              CSV File (.csv)
            </Button>
            <Button 
              variant={format === 'excel' ? 'primary' : 'outline'} 
              size="sm" 
              onClick={() => setFormat('excel')}
            >
              Excel (.xlsx)
            </Button>
          </div>
        </div>

      </div>
    </Modal>
  );
}
