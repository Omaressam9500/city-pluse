// Export main components
export { default as AppNavigator } from './navigation/AppNavigator';

// Export screens
export { default as SplashScreen } from './screens/SplashScreen';
export { default as LoginScreen } from './screens/auth/LoginScreen';
export { default as HomeScreen } from './screens/HomeScreen';
export { default as EventDetailsScreen } from './screens/events/EventDetailsScreen';
export { default as ProfileScreen } from './screens/profile/ProfileScreen';

// Export components
export { default as EventCard } from './components/EventCard';
export { default as SearchInput } from './components/SearchInput';

// Export hooks
export { useEvents } from './hooks/useEvents';
export { useEventDetails } from './hooks/useEventDetails';
export { useI18n } from './hooks/useI18n';

// Export i18n
export { default as i18n, changeLanguage, getCurrentLanguage, isRTL } from './i18n';

// Export services
export { default as searchService } from './services/searchService';
export { default as storageService } from './services/storage';
export { default as flashMessage } from './services/flashMessage';

// Export constants
export * from './constants';

// Export types
export * from './types';

// Export responsive utilities
export * from './utils/responsive';

 