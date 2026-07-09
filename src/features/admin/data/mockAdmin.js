import { roles } from '../../../constants/roles';

export const MOCK_ROLES = [
  { id: 'r1', name: roles.ADMIN, description: 'Full access to all settings, billing, and modules.', userCount: 3 },
  { id: 'r2', name: roles.MARKETING_MANAGER, description: 'Can manage campaigns, templates, and view reports.', userCount: 12 },
  { id: 'r3', name: roles.SALES_EXECUTIVE, description: 'Can manage contacts and view assigned campaigns.', userCount: 25 },
  { id: 'r4', name: roles.SUPPORT_AGENT, description: 'Read-only access to contacts for troubleshooting.', userCount: 8 },
  { id: 'r5', name: 'Custom - IT Ops', description: 'Can only access SMTP settings and Activity Logs.', userCount: 2 }
];

export const MOCK_TEAMS = [
  { id: 't1', name: 'Global Marketing', lead: 'Sarah Connor', members: 8, created: '2025-01-15' },
  { id: 't2', name: 'Enterprise Sales', lead: 'John Smith', members: 15, created: '2025-02-22' },
  { id: 't3', name: 'Customer Success', lead: 'Emily Davis', members: 10, created: '2025-03-10' },
  { id: 't4', name: 'IT Infrastructure', lead: 'Michael Chang', members: 3, created: '2025-06-01' }
];

const generateUsers = () => {
  const users = [];
  const rolesArr = [roles.ADMIN, roles.MARKETING_MANAGER, roles.SALES_EXECUTIVE, roles.SUPPORT_AGENT];
  const depts = ['Marketing', 'Sales', 'Support', 'IT', 'Executive'];
  
  for (let i = 1; i <= 50; i++) {
    const role = rolesArr[Math.floor(Math.random() * rolesArr.length)];
    const dept = depts[Math.floor(Math.random() * depts.length)];
    const isActive = Math.random() > 0.1;

    users.push({
      id: `usr-${i}`,
      name: `User ${i} Lastname`,
      email: `user${i}@company.com`,
      department: dept,
      role: role,
      status: isActive ? 'Active' : 'Disabled',
      lastLogin: new Date(Date.now() - Math.floor(Math.random() * 1000000000)).toISOString(),
      mfaEnabled: Math.random() > 0.3
    });
  }
  return users;
};

export const MOCK_USERS = generateUsers();

export const MOCK_INVITATIONS = [
  { id: 'inv-1', email: 'newhire1@company.com', role: roles.MARKETING_MANAGER, team: 'Global Marketing', sentAt: new Date(Date.now() - 86400000).toISOString(), status: 'Pending' },
  { id: 'inv-2', email: 'contractor@agency.com', role: roles.SUPPORT_AGENT, team: 'Customer Success', sentAt: new Date(Date.now() - 172800000).toISOString(), status: 'Expired' },
  { id: 'inv-3', email: 'saleslead@company.com', role: roles.SALES_EXECUTIVE, team: 'Enterprise Sales', sentAt: new Date(Date.now() - 3600000).toISOString(), status: 'Pending' }
];

const generateLogs = () => {
  const logs = [];
  const actions = ['User Login', 'Campaign Created', 'Role Changed', 'SMTP Configured', 'User Invited', 'MFA Reset'];
  
  for(let i=1; i<=100; i++) {
    logs.push({
      id: `log-${i}`,
      user: `user${Math.floor(Math.random() * 50) + 1}@company.com`,
      action: actions[Math.floor(Math.random() * actions.length)],
      ip: `192.168.1.${Math.floor(Math.random() * 255)}`,
      timestamp: new Date(Date.now() - Math.floor(Math.random() * 864000000)).toISOString()
    });
  }
  return logs.sort((a,b) => new Date(b.timestamp) - new Date(a.timestamp));
};

export const MOCK_ACTIVITY_LOGS = generateLogs();

export const ORG_OVERVIEW = {
  name: 'Acme Corporation',
  workspaceId: 'ws_8f92j3n8d',
  plan: 'Enterprise Plus',
  activeUsers: 48,
  seatLimit: 100,
  storageUsed: 245.8, // GB
  storageLimit: 1000,
  teams: 4,
  roles: 5
};
