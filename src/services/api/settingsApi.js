import { api, useMockApi } from './apiClient';
import { mockSettingsData } from '../../features/settings/data/mockSettingsData';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const settingsApi = {
  getSettings: async (section) => {
    if (useMockApi) {
      await delay(600);
      if (section && mockSettingsData[section]) {
        return { success: true, data: mockSettingsData[section] };
      }
      return { success: true, data: mockSettingsData };
    }
    const url = section ? `/settings/${section}` : '/settings';
    return api.get(url);
  },

  updateSettings: async (section, newSettings) => {
    if (useMockApi) {
      await delay(800);
      if (mockSettingsData[section]) {
        return { success: true, data: { ...mockSettingsData[section], ...newSettings } };
      }
      return Promise.reject({ status: 404, message: 'Settings section not found' });
    }
    return api.patch(`/settings/${section}`, newSettings);
  }
};
