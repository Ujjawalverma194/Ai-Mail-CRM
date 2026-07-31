import { mockContacts } from '../data/mockContacts';

// In-memory store for the session
let contactsStore = [...mockContacts];

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const contactService = {
  getContacts: async (params = {}) => {
    await delay(600); // Simulate network

    const { page = 1, limit = 10, search = '', status = '', tags = [] } = params;

    let filtered = [...contactsStore];

    // Search filter
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(c => 
        c.name.toLowerCase().includes(q) || 
        c.email.toLowerCase().includes(q) || 
        c.company.toLowerCase().includes(q)
      );
    }

    // Status filter
    if (status) {
      filtered = filtered.filter(c => c.status === status);
    }

    // Tags filter (must contain all selected tags)
    if (tags && tags.length > 0) {
      filtered = filtered.filter(c => tags.every(t => c.tags.includes(t)));
    }

    const total = filtered.length;
    const totalPages = Math.ceil(total / limit);
    const offset = (page - 1) * limit;
    const paginatedItems = filtered.slice(offset, offset + limit);

    return {
      data: paginatedItems,
      meta: {
        total,
        page,
        limit,
        totalPages
      }
    };
  },

  getContactById: async (id) => {
    await delay(400);
    const contact = contactsStore.find(c => c.id === id);
    if (!contact) throw new Error('Contact not found');
    return contact;
  },

  createContact: async (contactData) => {
    await delay(800);
    const newContact = {
      tags: [],
      status: 'Active',
      ...contactData,
      id: "C-" + Math.floor(Math.random() * 10000).toString().padStart(4, '0'),
      name: contactData.firstName + " " + contactData.lastName,
      createdAt: new Date().toISOString().split('T')[0],
      lastActivity: new Date().toISOString().split('T')[0],
      avatar: "https://i.pravatar.cc/150?u=" + contactData.email
    };
    contactsStore.unshift(newContact);
    return newContact;
  },

  updateContact: async (id, contactData) => {
    await delay(800);
    const index = contactsStore.findIndex(c => c.id === id);
    if (index === -1) throw new Error('Contact not found');
    
    contactsStore[index] = { 
      ...contactsStore[index], 
      ...contactData,
      name: (contactData.firstName || contactsStore[index].firstName) + " " + (contactData.lastName || contactsStore[index].lastName)
    };
    return contactsStore[index];
  },

  deleteContact: async (id) => {
    await delay(600);
    contactsStore = contactsStore.filter(c => c.id !== id);
    return true;
  },

  deleteMultiple: async (ids) => {
    await delay(1000);
    contactsStore = contactsStore.filter(c => !ids.includes(c.id));
    return true;
  },

  importContacts: async (fileData) => {
    await delay(1500); // Simulate upload and processing
    return { success: true, count: 24 }; // Mock response
  }
};
