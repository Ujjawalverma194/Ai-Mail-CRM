import React, { useState, useEffect, useCallback } from 'react';
import { Plus, UploadCloud, DownloadCloud } from 'lucide-react';
import { toast } from 'react-toastify';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import Button from '../../../components/ui/Button';
import Card from '../../../components/ui/Card';

import { contactService } from '../services/contactService';
import ContactsTable from '../components/ContactsTable';
import ContactFilters from '../components/ContactFilters';
import ContactFormModal from '../components/ContactFormModal';
import ImportContactsModal from '../components/ImportContactsModal';
import ExportContactsModal from '../components/ExportContactsModal';

export default function ContactsList() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  
  // Filters & State
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  
  // Modals
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [contactToEdit, setContactToEdit] = useState(null);

  const fetchContacts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await contactService.getContacts({ page: 1, limit: 50, search });
      setData(res.data);
      setTotal(res.meta.total);
    } catch (err) {
      toast.error('Failed to load contacts');
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchContacts();
    }, 300); // Debounce search
    return () => clearTimeout(delayDebounceFn);
  }, [fetchContacts]);

  const handleAdd = () => {
    setContactToEdit(null);
    setFormModalOpen(true);
  };

  const handleEdit = (contact) => {
    setContactToEdit(contact);
    setFormModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      try {
        await contactService.deleteContact(id);
        toast.success('Contact deleted');
        fetchContacts();
        setSelectedIds(selectedIds.filter(selId => selId !== id));
      } catch (err) {
        toast.error('Delete failed');
      }
    }
  };

  const handleBulkDelete = async () => {
    if (window.confirm("Are you sure you want to delete " + selectedIds.length + " contacts?")) {
      try {
        await contactService.deleteMultiple(selectedIds);
        toast.success("Deleted " + selectedIds.length + " contacts");
        setSelectedIds([]);
        fetchContacts();
      } catch (err) {
        toast.error('Bulk delete failed');
      }
    }
  };

  const handleSaveForm = (savedContact) => {
    fetchContacts();
  };

  return (
    <PageWrapper 
      title="Contacts" 
      subtitle="Manage your audience and segments."
      actions={
        <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
          {selectedIds.length > 0 && (
            <Button variant="danger" onClick={handleBulkDelete}>
              Delete ({selectedIds.length})
            </Button>
          )}
          <Button variant="outline" iconLeft={<UploadCloud size={16} />} onClick={() => setImportModalOpen(true)}>
            Import
          </Button>
          <Button variant="outline" iconLeft={<DownloadCloud size={16} />} onClick={() => setExportModalOpen(true)}>
            Export
          </Button>
          <Button variant="primary" iconLeft={<Plus size={16} />} onClick={handleAdd}>
            Add Contact
          </Button>
        </div>
      }
    >
      <Card style={{ padding: 'var(--space-20)' }}>
        <ContactFilters 
          search={search} 
          onSearchChange={setSearch} 
          onFilterClick={() => toast.info('Advanced filters coming soon')} 
        />
        
        <ContactsTable 
          data={data}
          loading={loading}
          selectedIds={selectedIds}
          onSelectionChange={setSelectedIds}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </Card>

      <ContactFormModal 
        isOpen={formModalOpen} 
        onClose={() => setFormModalOpen(false)}
        contact={contactToEdit}
        onSave={handleSaveForm}
      />

      <ImportContactsModal 
        isOpen={importModalOpen}
        onClose={() => setImportModalOpen(false)}
        onImportComplete={fetchContacts}
      />

      <ExportContactsModal 
        isOpen={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
        selectedCount={selectedIds.length}
        totalCount={total}
      />
    </PageWrapper>
  );
}
