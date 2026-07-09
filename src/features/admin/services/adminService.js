import { MOCK_USERS, MOCK_TEAMS, MOCK_ROLES, MOCK_INVITATIONS, MOCK_ACTIVITY_LOGS, ORG_OVERVIEW } from '../data/mockAdmin';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

let users = [...MOCK_USERS];
let invitations = [...MOCK_INVITATIONS];

export const adminService = {
  getOverview: async () => {
    await delay(300);
    return ORG_OVERVIEW;
  },

  getUsers: async () => {
    await delay(500);
    return users;
  },

  addUser: async (userData) => {
    await delay(800);
    const newUser = {
      id: `usr-${Date.now()}`,
      ...userData,
      status: 'Active',
      lastLogin: null,
      mfaEnabled: false
    };
    users.unshift(newUser);
    return newUser;
  },

  getTeams: async () => {
    await delay(400);
    return MOCK_TEAMS;
  },

  getRoles: async () => {
    await delay(400);
    return MOCK_ROLES;
  },

  getInvitations: async () => {
    await delay(300);
    return invitations;
  },

  sendInvitation: async (inviteData) => {
    await delay(600);
    const newInv = {
      id: `inv-${Date.now()}`,
      ...inviteData,
      sentAt: new Date().toISOString(),
      status: 'Pending'
    };
    invitations.unshift(newInv);
    return newInv;
  },

  getActivityLogs: async () => {
    await delay(500);
    return MOCK_ACTIVITY_LOGS;
  }
};
