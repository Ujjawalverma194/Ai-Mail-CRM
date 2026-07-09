import React from 'react';
import { Search, Filter } from 'lucide-react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

export default function ContactFilters({ search, onSearchChange, onFilterClick }) {
  return (
    <div style={{ display: 'flex', gap: 'var(--space-12)', marginBottom: 'var(--space-20)' }}>
      <div style={{ flex: 1, maxWidth: '400px' }}>
        <Input 
          type="text"
          placeholder="Search by name, email, or company..."
          prefix={<Search size={16} />}
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <Button variant="outline" iconLeft={<Filter size={16} />} onClick={onFilterClick}>
        Advanced Filters
      </Button>
    </div>
  );
}
