import { mockSettingsData } from '../data/mockSettingsData';

// Simulating network delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

class SettingsService {
  constructor() {
    // Initialize with mock data, in a real app this would be fetched from API
    this.settings = JSON.parse(JSON.stringify(mockSettingsData));
  }

  async getSettings(section) {
    await delay(600); // Simulate network latency
    
    if (section && this.settings[section]) {
      return this.settings[section];
    }
    
    // If no section specified, return all
    return this.settings;
  }

  async updateSettings(section, newSettings) {
    await delay(800); // Simulate network latency
    
    if (this.settings[section]) {
      this.settings[section] = {
        ...this.settings[section],
        ...newSettings
      };
      
      // Real app would make a PUT/PATCH request to /api/settings/:section
      // return axios.put(`/api/settings/${section}`, newSettings);
      
      return this.settings[section];
    }
    
    throw new Error(`Settings section ${section} not found`);
  }

  async getBillingUsage() {
    await delay(500);
    return this.settings.billing.usage;
  }
}

export const settingsService = new SettingsService();
