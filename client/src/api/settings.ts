import api from './api';

export interface AppSettings {
  theme: 'light' | 'dark';
  primaryColor: string;
  secondaryColor: string;
  titleFontSize: number;
  titleColor: string;
  bodyFontSize: number;
  bodyColor: string;
  arabicFont: string;
  englishFont: string;
  aiInstructions: string;
}

// Description: Get app settings
// Endpoint: GET /api/settings
// Request: {}
// Response: { settings: AppSettings }
export const getSettings = () => {
  // Mocking the response - get from localStorage or defaults
  return new Promise((resolve) => {
    setTimeout(() => {
      const savedSettings = localStorage.getItem('app-settings');
      const defaultSettings: AppSettings = {
        theme: 'light',
        primaryColor: '#3b82f6',
        secondaryColor: '#8b5cf6',
        titleFontSize: 24,
        titleColor: '#1f2937',
        bodyFontSize: 16,
        bodyColor: '#374151',
        arabicFont: 'ArabicFont1',
        englishFont: 'EnglishFont1',
        aiInstructions: 'Create engaging and creative content that fits the context.'
      };

      const settings = savedSettings ? { ...defaultSettings, ...JSON.parse(savedSettings) } : defaultSettings;

      resolve({ settings });
    }, 300);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/settings');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Update app settings
// Endpoint: PUT /api/settings
// Request: { settings: Partial<AppSettings> }
// Response: { success: boolean, settings: AppSettings }
export const updateSettings = (settings: Partial<AppSettings>) => {
  // Mocking the response - save to localStorage
  return new Promise((resolve) => {
    setTimeout(() => {
      const currentSettings = localStorage.getItem('app-settings');
      const current = currentSettings ? JSON.parse(currentSettings) : {};
      const updated = { ...current, ...settings };

      localStorage.setItem('app-settings', JSON.stringify(updated));

      resolve({
        success: true,
        settings: updated
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.put('/api/settings', { settings });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Reset settings to default
// Endpoint: POST /api/settings/reset
// Request: {}
// Response: { success: boolean, settings: AppSettings }
export const resetSettings = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      const defaultSettings: AppSettings = {
        theme: 'light',
        primaryColor: '#3b82f6',
        secondaryColor: '#8b5cf6',
        titleFontSize: 24,
        titleColor: '#1f2937',
        bodyFontSize: 16,
        bodyColor: '#374151',
        arabicFont: 'ArabicFont1',
        englishFont: 'EnglishFont1',
        aiInstructions: 'Create engaging and creative content that fits the context.'
      };

      localStorage.setItem('app-settings', JSON.stringify(defaultSettings));

      resolve({
        success: true,
        settings: defaultSettings
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/settings/reset');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};