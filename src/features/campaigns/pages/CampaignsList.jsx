import React, { useState, useEffect, useCallback } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import PageWrapper from '../../../layouts/DashboardLayout/PageWrapper';
import Button from '../../../components/ui/Button';
import Card from '../../../components/ui/Card';

import { campaignService } from '../services/campaignService';
import CampaignsTable from '../components/CampaignsTable';
import CampaignFilters from '../components/CampaignFilters';
import CampaignPreviewModal from '../components/CampaignPreviewModal';

export default function CampaignsList() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters & State
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedIds, setSelectedIds] = useState([]);
  
  // Modals
  const [previewModalOpen, setPreviewModalOpen] = useState(false);

  const fetchCampaigns = useCallback(async () => {
    setLoading(true);
    try {
      const res = await campaignService.getCampaigns({ page: 1, limit: 50, search, status: statusFilter });
      setData(res.data);
    } catch (err) {
      toast.error('Failed to load campaigns');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchCampaigns();
    }, 300);
    return () => clearTimeout(delayDebounceFn);
  }, [fetchCampaigns]);

  const handleDuplicate = async (id) => {
    try {
      await campaignService.duplicateCampaign(id);
      toast.success('Campaign duplicated successfully');
      fetchCampaigns();
    } catch (err) {
      toast.error('Failed to duplicate');
    }
  };

  const handleArchive = async (id) => {
    try {
      await campaignService.bulkAction([id], 'archive');
      toast.info('Campaign archived');
      fetchCampaigns();
    } catch (err) {
      toast.error('Failed to archive');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this campaign?')) {
      try {
        await campaignService.deleteCampaign(id);
        toast.success('Campaign deleted');
        fetchCampaigns();
        setSelectedIds(selectedIds.filter(selId => selId !== id));
      } catch (err) {
        toast.error('Delete failed');
      }
    }
  };

  const handleBulkDelete = async () => {
    if (window.confirm("Are you sure you want to delete " + selectedIds.length + " campaigns?")) {
      try {
        await campaignService.bulkAction(selectedIds, 'delete');
        toast.success("Deleted " + selectedIds.length + " campaigns");
        setSelectedIds([]);
        fetchCampaigns();
      } catch (err) {
        toast.error('Bulk delete failed');
      }
    }
  };

  return (
    <PageWrapper 
      title="Campaigns" 
      subtitle="Create, schedule, and manage your email campaigns."
      actions={
        <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
          {selectedIds.length > 0 && (
            <Button variant="danger" onClick={handleBulkDelete} iconLeft={<Trash2 size={16} />}>
              Delete ({selectedIds.length})
            </Button>
          )}
          <Button variant="primary" iconLeft={<Plus size={16} />} onClick={() => navigate('/campaigns/create')}>
            Create Campaign
          </Button>
        </div>
      }
    >
      <Card style={{ padding: 'var(--space-20)' }}>
        <CampaignFilters 
          search={search} 
          onSearchChange={setSearch} 
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
        />
        
        <CampaignsTable 
          data={data}
          loading={loading}
          selectedIds={selectedIds}
          onSelectionChange={setSelectedIds}
          onDuplicate={handleDuplicate}
          onArchive={handleArchive}
          onDelete={handleDelete}
        />
      </Card>

      <CampaignPreviewModal 
        isOpen={previewModalOpen}
        onClose={() => setPreviewModalOpen(false)}
      />
    </PageWrapper>
  );
}
