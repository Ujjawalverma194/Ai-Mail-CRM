export const WORKFLOW_STATUSES = ['Active', 'Paused', 'Draft'];
export const TRIGGER_TYPES = ['Contact Added', 'Tag Added', 'Campaign Opened', 'Campaign Clicked', 'Purchase', 'Custom Event'];

const generateAutomations = () => {
  const automations = [];
  
  for (let i = 1; i <= 20; i++) {
    const status = WORKFLOW_STATUSES[Math.floor(Math.random() * WORKFLOW_STATUSES.length)];
    const trigger = TRIGGER_TYPES[Math.floor(Math.random() * TRIGGER_TYPES.length)];
    
    automations.push({
      id: "wf-" + i,
      name: "Automation Workflow " + i,
      status: status,
      trigger: trigger,
      enrolledContacts: status === 'Draft' ? 0 : Math.floor(Math.random() * 10000),
      totalRuns: status === 'Draft' ? 0 : Math.floor(Math.random() * 25000),
      createdAt: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString(),
      updatedAt: new Date(Date.now() - Math.floor(Math.random() * 5000000000)).toISOString(),
    });
  }

  // Curate top a few for realism
  automations[0] = { ...automations[0], name: 'Welcome Series (New Subscribers)', status: 'Active', trigger: 'Contact Added', enrolledContacts: 12450, totalRuns: 45000 };
  automations[1] = { ...automations[1], name: 'Abandoned Cart Recovery', status: 'Active', trigger: 'Custom Event', enrolledContacts: 850, totalRuns: 12400 };
  automations[2] = { ...automations[2], name: 'VIP Lead Nurturing', status: 'Paused', trigger: 'Tag Added' };
  
  return automations;
};

export const mockAutomations = generateAutomations();

export const mockTemplates = [
  { id: 't1', name: 'Welcome Series', description: 'Greet new subscribers with a 3-part email series.', icon: 'Mail' },
  { id: 't2', name: 'Abandoned Cart', description: 'Recover lost sales by reminding customers of their cart.', icon: 'ShoppingCart' },
  { id: 't3', name: 'Re-engagement', description: 'Win back inactive subscribers before cleaning your list.', icon: 'RefreshCw' },
  { id: 't4', name: 'Lead Nurturing', description: 'Educate prospects with automated content drips.', icon: 'Filter' },
  { id: 't5', name: 'Birthday Campaign', description: "Send a special offer on a contact's birthday.", icon: 'Gift' },
  { id: 't6', name: 'Product Launch', description: 'Build anticipation with a multi-step launch sequence.', icon: 'Rocket' },
];
