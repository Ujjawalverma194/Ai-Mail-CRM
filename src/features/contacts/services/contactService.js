import { api } from '../../../services/api/apiClient';

const mapStatusToUi = (status) => {
  const normalized = String(status || '').toUpperCase();
  if (normalized === 'SUBSCRIBED') return 'Active';
  if (normalized === 'UNSUBSCRIBED') return 'Unsubscribed';
  if (normalized === 'BOUNCED') return 'Bounced';
  return status || 'Active';
};

const mapContact = (row) => {
  const firstName = row?.firstName || '';
  const lastName = row?.lastName || '';
  const name = (firstName + ' ' + lastName).trim() || row?.email || 'Unknown Contact';

  return {
    id: row?.id,
    firstName,
    lastName,
    name,
    email: row?.email || '',
    phone: row?.phone || '-',
    company: row?.company || 'N/A',
    jobTitle: row?.jobTitle || '',
    status: mapStatusToUi(row?.status),
    tags: Array.isArray(row?.tags) ? row.tags : [],
    createdAt: row?.createdAt || new Date().toISOString().split('T')[0],
    lastActivity: row?.lastActivity || 'Recently',
    avatar: 'https://i.pravatar.cc/150?u=' + encodeURIComponent(row?.email || name),
  };
};

export const contactService = {
  getContacts: async (params = {}) => {
    const { page = 1, limit = 10, search = '', status = '', tags = [] } = params;

    const res = await api.get('/contacts', { params: { page, limit } });
    let mapped = (res?.data || []).map(mapContact);

    if (search) {
      const q = search.toLowerCase();
      mapped = mapped.filter(
        (c) => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.company.toLowerCase().includes(q)
      );
    }

    if (status) {
      mapped = mapped.filter((c) => c.status === status);
    }

    if (tags && tags.length > 0) {
      mapped = mapped.filter((c) => tags.every((t) => c.tags.includes(t)));
    }

    return {
      data: mapped,
      meta: {
        total: res?.meta?.totalItems ?? mapped.length,
        page: res?.meta?.currentPage ?? page,
        limit: res?.meta?.itemsPerPage ?? limit,
        totalPages: res?.meta?.totalPages ?? 1,
      },
    };
  },

  getContactById: async (id) => {
    const res = await api.get('/contacts/' + id);
    return mapContact(res?.data);
  },

  createContact: async (contactData) => {
    const payload = {
      email: contactData.email,
      firstName: contactData.firstName || '',
      lastName: contactData.lastName || '',
      status: 'SUBSCRIBED',
      tags: contactData.tags || [],
    };

    const res = await api.post('/contacts', payload);
    return mapContact(res?.data);
  },

  updateContact: async (id, contactData) => {
    const payload = {
      firstName: contactData.firstName,
      lastName: contactData.lastName,
      status: contactData.status,
      tags: contactData.tags,
    };

    const res = await api.put('/contacts/' + id, payload);
    return mapContact(res?.data);
  },

  deleteContact: async (id) => {
    await api.delete('/contacts/' + id);
    return true;
  },

  deleteMultiple: async (ids) => {
    await Promise.all(ids.map((id) => api.delete('/contacts/' + id)));
    return true;
  },

  importContacts: async () => {
    return { success: true, count: 0 };
  },
};
