import React, { useState, useRef } from 'react';
import Modal from '../../../components/overlays/Modal';
import Button from '../../../components/ui/Button';
import { UploadCloud, CheckCircle, FileText } from 'lucide-react';
import { toast } from 'react-toastify';
import { contactService } from '../services/contactService';

export default function ImportContactsModal({ isOpen, onClose, onImportComplete }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Basic check for CSV extension (could be improved)
      if (file.name.endsWith('.csv') || file.type === 'text/csv') {
        setSelectedFile(file);
      } else {
        toast.error('Please select a valid CSV file.');
      }
    }
  };

  const handleUpload = () => {
    if (!selectedFile) {
      toast.error('Please select a file first.');
      return;
    }
    // Mock CSV parsing step
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 1000);
  };

  const handleImport = async () => {
    setLoading(true);
    try {
      const res = await contactService.importContacts({});
      toast.success(res.count + " contacts imported successfully!");
      onImportComplete();
      onClose();
      // Reset state for next open
      setTimeout(() => {
        setStep(1);
        setSelectedFile(null);
      }, 500);
    } catch (err) {
      toast.error('Import failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setStep(1);
    setSelectedFile(null);
    onClose();
  };

  const footer1 = (
    <>
      <Button variant="ghost" onClick={handleClose}>Cancel</Button>
      <Button variant="primary" onClick={handleUpload} loading={loading} disabled={!selectedFile}>Upload & Preview</Button>
    </>
  );

  const footer2 = (
    <>
      <Button variant="ghost" onClick={() => setStep(1)} disabled={loading}>Back</Button>
      <Button variant="primary" onClick={handleImport} loading={loading}>Confirm Import</Button>
    </>
  );

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={handleClose} 
      title="Import Contacts"
      footer={step === 1 ? footer1 : footer2}
    >
      {step === 1 && (
        <div style={{ textAlign: 'center', padding: 'var(--space-32) var(--space-20)' }}>
          <div style={{ width: 64, height: 64, margin: '0 auto var(--space-16)', borderRadius: '50%', backgroundColor: 'rgba(37,99,235,0.1)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <UploadCloud size={32} />
          </div>
          <h4 style={{ margin: '0 0 var(--space-8)' }}>Upload CSV File</h4>
          <p className="text-muted" style={{ margin: '0 0 var(--space-20)' }}>Drag and drop your contacts CSV file here, or click to browse.</p>
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept=".csv, text/csv" 
            style={{ display: 'none' }} 
          />
          
          <div 
            onClick={handleFileClick}
            style={{ 
              border: '2px dashed var(--border-divider)', 
              borderRadius: 'var(--radius-cards)', 
              padding: 'var(--space-24)', 
              cursor: 'pointer',
              backgroundColor: selectedFile ? 'rgba(37, 99, 235, 0.05)' : 'transparent',
              transition: 'background-color 0.2s'
            }}
          >
            {selectedFile ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <FileText size={20} className="text-primary" />
                <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{selectedFile.name}</span>
              </div>
            ) : (
              <span className="text-primary" style={{ fontWeight: 500 }}>Browse Files</span>
            )}
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)', marginBottom: 'var(--space-20)', padding: 'var(--space-12)', backgroundColor: 'rgba(16,185,129,0.1)', color: 'var(--color-success)', borderRadius: 'var(--radius-buttons)' }}>
            <CheckCircle size={18} />
            <span style={{ fontWeight: 500 }}>File parsed successfully! Found 24 valid contacts.</span>
          </div>
          
          <h4 style={{ margin: '0 0 var(--space-12)' }}>Data Mapping Preview</h4>
          <div style={{ border: '1px solid var(--border-divider)', borderRadius: 'var(--radius-cards)', overflow: 'hidden' }}>
            <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
              <thead style={{ backgroundColor: 'var(--bg-main)' }}>
                <tr>
                  <th style={{ padding: 'var(--space-8) var(--space-12)' }}>First Name</th>
                  <th style={{ padding: 'var(--space-8) var(--space-12)' }}>Email</th>
                  <th style={{ padding: 'var(--space-8) var(--space-12)' }}>Company</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderTop: '1px solid var(--border-divider)' }}>
                  <td style={{ padding: 'var(--space-8) var(--space-12)' }}>Sarah</td>
                  <td style={{ padding: 'var(--space-8) var(--space-12)' }}>sarah@example.com</td>
                  <td style={{ padding: 'var(--space-8) var(--space-12)' }}>Acme Corp</td>
                </tr>
                <tr style={{ borderTop: '1px solid var(--border-divider)' }}>
                  <td style={{ padding: 'var(--space-8) var(--space-12)' }}>John</td>
                  <td style={{ padding: 'var(--space-8) var(--space-12)' }}>john@demo.com</td>
                  <td style={{ padding: 'var(--space-8) var(--space-12)' }}>Globex</td>
                </tr>
                <tr style={{ borderTop: '1px solid var(--border-divider)' }}>
                  <td colSpan={3} style={{ padding: 'var(--space-8) var(--space-12)', color: 'var(--text-muted)', textAlign: 'center' }}>+ 22 more rows</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </Modal>
  );
}
