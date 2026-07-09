import React from 'react';
import DataTable from '../../../components/tables/DataTable';
import Badge from '../../../components/ui/Badge';
import Button from '../../../components/ui/Button';
import Card from '../../../components/ui/Card';
import { MoreHorizontal } from 'lucide-react';

const mockCampaigns = [
  { id: 1, name: "Q3 Product Update", status: "Sent", audience: "All Customers", date: "Oct 12", opens: "28%", clicks: "4.2%" },
  { id: 2, name: "Black Friday Promo", status: "Draft", audience: "Inactive Users", date: "-", opens: "-", clicks: "-" },
  { id: 3, name: "Welcome Series - 1", status: "Active", audience: "New Signups", date: "Ongoing", opens: "45%", clicks: "12%" },
  { id: 4, name: "Churn Prevention", status: "Sent", audience: "Risk Group", date: "Oct 10", opens: "18%", clicks: "1.1%" },
];

const columns = [
  { 
    header: 'Campaign Name', 
    accessorKey: 'name',
    cell: (row) => <span style={{ fontWeight: 500 }}>{row.name}</span>
  },
  { 
    header: 'Status', 
    cell: (row) => {
      let color = 'default';
      if (row.status === 'Sent') color = 'primary';
      if (row.status === 'Active') color = 'success';
      if (row.status === 'Draft') color = 'warning';
      
      // Use standard div since Badge wasn't fully styled with variants yet, or use basic inline styles
      return (
        <span style={{ 
          fontSize: '0.75rem', 
          padding: '4px 8px', 
          borderRadius: '12px',
          backgroundColor: 'var(--color-' + (color === 'default' ? 'info' : color) + ')',
          color: '#fff',
          fontWeight: 600
        }}>
          {row.status}
        </span>
      );
    }
  },
  { header: 'Audience', accessorKey: 'audience' },
  { header: 'Date', accessorKey: 'date' },
  { header: 'Open Rate', accessorKey: 'opens' },
  { header: 'Click Rate', accessorKey: 'clicks' },
  { 
    header: '', 
    cell: () => (
      <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
        <MoreHorizontal size={18} />
      </button>
    )
  },
];

export default function RecentCampaignsTable({ loading }) {
  return (
    <Card style={{ padding: 'var(--space-20)', overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-16)' }}>
        <h3 style={{ margin: 0, fontSize: '1rem' }}>Recent Campaigns</h3>
        <Button variant="ghost" size="sm">View All</Button>
      </div>
      <DataTable columns={columns} data={mockCampaigns} loading={loading} />
    </Card>
  );
}
