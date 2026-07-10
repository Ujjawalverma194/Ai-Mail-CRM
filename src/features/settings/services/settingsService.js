import { settingsApi } from '../../../services/api/settingsApi';
import { mockSettingsData } from '../data/mockSettingsData';

class SettingsService {
  async getSettings(section) {
    try {
      const res = await settingsApi.getSettings(section);
      const data = res?.data;

      if (section) {
        return data && Object.keys(data).length > 0 ? data : { ...(mockSettingsData[section] || {}) };
      }

      return data && Object.keys(data).length > 0 ? data : { ...mockSettingsData };
    } catch (_error) {
      if (section) {
        return { ...(mockSettingsData[section] || {}) };
      }
      return { ...mockSettingsData };
    }
  }

  async updateSettings(section, newSettings) {
    try {
      const res = await settingsApi.updateSettings(section, newSettings);
      return res?.data || { ...(mockSettingsData[section] || {}), ...newSettings };
    } catch (_error) {
      return { ...(mockSettingsData[section] || {}), ...newSettings };
    }
  }

  async getBillingUsage() {
    const billing = await this.getSettings('billing');
    return billing?.usage || { emailsSent: 0, emailLimit: 0, contactsCount: 0, contactsLimit: 0 };
  }
}

export const settingsService = new SettingsService();
