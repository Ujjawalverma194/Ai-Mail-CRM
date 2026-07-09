import { MOCK_PROVIDERS, MOCK_DOMAINS, MOCK_LOGS, HEALTH_METRICS } from '../data/mockSmtp';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const smtpService = {
  getProviders: async () => {
    await delay(400);
    return MOCK_PROVIDERS;
  },

  getDomains: async () => {
    await delay(300);
    return MOCK_DOMAINS;
  },

  getLogs: async () => {
    await delay(600);
    return MOCK_LOGS;
  },

  getHealthMetrics: async () => {
    await delay(200);
    return HEALTH_METRICS;
  },

  testConnection: async (config) => {
    await delay(1500); // Simulate network handshake
    if (config.host === 'mail.company.local') {
      return { success: false, message: 'Connection timed out. Check firewall settings.' };
    }
    return { success: true, message: 'Successfully authenticated with SMTP server.' };
  },

  verifyDomain: async (domainId) => {
    await delay(2000);
    return { success: true, message: 'DNS records verified successfully.' };
  }
};
