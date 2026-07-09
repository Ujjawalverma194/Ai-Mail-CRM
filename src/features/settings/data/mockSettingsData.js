export const mockSettingsData = {
  general: {
    workspaceName: 'Acme Corp Marketing',
    organizationName: 'Acme Corp',
    primaryColor: '#6366F1',
    logoUrl: '',
    language: 'en',
    timezone: 'UTC',
    currency: 'USD',
    dateFormat: 'YYYY-MM-DD',
    timeFormat: '24h',
  },
  preferences: {
    theme: 'system',
    density: 'comfortable',
    keyboardShortcuts: true,
    highContrast: false,
    reduceMotion: false,
    showTooltips: true,
  },
  email: {
    defaultSenderName: 'Marketing Team',
    defaultSenderEmail: 'marketing@acmecorp.com',
    replyToEmail: 'support@acmecorp.com',
    defaultTemplateId: 'temp_1',
    trackOpens: true,
    trackClicks: true,
    signature: 'Best regards,\nThe Acme Marketing Team',
  },
  ai: {
    defaultModel: 'gpt-4o',
    writingTone: 'professional',
    creativityLevel: 0.7,
    generationLanguage: 'en',
    promptPreferences: 'Include a call to action at the end.',
    dailyGenerationLimit: 1000,
  },
  notifications: {
    emailNotifications: true,
    browserNotifications: true,
    campaignAlerts: true,
    securityAlerts: true,
    weeklyReports: true,
    marketingNotifications: false,
  },
  security: {
    passwordPolicy: 'strong',
    twoFactorAuth: false,
    sessionTimeoutMinutes: 60,
    allowedIPs: '',
  },
  integrations: {
    connectedApps: [
      { id: 'app_1', name: 'Salesforce', status: 'connected' },
      { id: 'app_2', name: 'HubSpot', status: 'disconnected' }
    ],
    apiKeys: [
      { id: 'key_1', name: 'Production API Key', created: '2023-01-01', lastUsed: '2023-10-05' }
    ],
    webhooks: []
  },
  billing: {
    currentPlan: 'Enterprise',
    billingCycle: 'Annually',
    nextBillingDate: '2026-12-31',
    paymentMethod: 'Visa ending in 4242',
    usage: {
      emailsSent: 450000,
      emailLimit: 1000000,
      contactsCount: 85000,
      contactsLimit: 100000,
    }
  },
  audit: {
    logRetentionDays: 90,
  },
  backup: {
    autoBackup: true,
    backupFrequency: 'daily',
    retentionDays: 30,
  }
};
