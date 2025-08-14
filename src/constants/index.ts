// API Configuration
export const API_CONFIG = {
  BASE_URL: 'https://app.ticketmaster.com/discovery/v2',
  API_KEY: 'ikmp5VEMfCCTYrAlj3xtEa2jOhlFAklh', // Replace with your actual API key
  ENDPOINTS: {
    EVENTS: '/events.json',
    VENUES: '/venues.json',
  },
};

// App Colors
export const COLORS = {
  primary: '#007AFF',
  secondary: '#5856D6',
  background: '#F2F2F7',
  surface: '#FFFFFF',
  text: '#000000',
  textSecondary: '#8E8E93',
  border: '#C6C6C8',
  success: '#34C759',
  error: '#FF3B30',
  warning: '#FF9500',
  info: '#5AC8FA',
};

// App Dimensions
export const DIMENSIONS = {
  padding: 16,
  margin: 16,
  borderRadius: 8,
  iconSize: 24,
  buttonHeight: 48,
};

// Storage Keys
export const STORAGE_KEYS = {
  USER_DATA: 'user_data',
  FAVORITE_EVENTS: 'favorite_events',
  FAVORITE_IDS: 'favorite_ids',
  LANGUAGE: 'language',
  THEME: 'theme',
};

// Event Categories
export const EVENT_CATEGORIES = [
  'Music',
  'Sports',
  'Arts & Theater',
  'Family',
  'Comedy',
  'Film',
  'Miscellaneous',
];

// Languages
export const LANGUAGES = {
  en: 'English',
  ar: 'العربية',
};

// Default User
export const DEFAULT_USER = {
  id: '1',
  name: 'User',
  email: 'user@example.com',
  language: 'en' as const,
  favoriteEvents: [],
}; 