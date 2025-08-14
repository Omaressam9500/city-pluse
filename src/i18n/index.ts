import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { I18nManager, Alert } from 'react-native';
import RNRestart from 'react-native-restart';
import { STORAGE_KEYS } from '../constants';

// Import translations
import en from './en.json';
import ar from './ar.json';

const resources = {
  en: {
    translation: en,
  },
  ar: {
    translation: ar,
  },
};

// Language detection
const getLanguage = async (): Promise<string> => {
  try {
    const storedLanguage = await AsyncStorage.getItem(STORAGE_KEYS.LANGUAGE);
    return storedLanguage || 'en';
  } catch (error) {
    console.error('Error getting language:', error);
    return 'en';
  }
};

// Initialize i18next
const initializeI18n = async () => {
  const language = await getLanguage();
  
  // Set RTL for Arabic
  if (language === 'ar' && !I18nManager.isRTL) {
    I18nManager.forceRTL(true);
  } else if (language === 'en' && I18nManager.isRTL) {
    I18nManager.forceRTL(false);
  }

  await i18n
    .use(initReactI18next)
    .init({
      resources,
      lng: language,
      fallbackLng: 'en',
      interpolation: {
        escapeValue: false,
      },
      react: {
        useSuspense: false,
      },
    });
};

// Language switching with app restart
export const changeLanguage = async (language: 'en' | 'ar') => {
  try {
    // Save language preference
    await AsyncStorage.setItem(STORAGE_KEYS.LANGUAGE, language);
    
    // Change i18next language
    await i18n.changeLanguage(language);
    
    // Set RTL
    const isRTL = language === 'ar';
    if (I18nManager.isRTL !== isRTL) {
      I18nManager.forceRTL(isRTL);
      
      // Show alert and restart app
      Alert.alert(
        'Language Changed',
        'The app will restart to apply the language changes.',
        [
          {
            text: 'OK',
            onPress: () => {
              // Restart the app
              RNRestart.Restart();
            },
          },
        ]
      );
    } else {
      // Language changed but RTL didn't change, just show success message
      Alert.alert('Success', 'Language changed successfully!');
    }
  } catch (error) {
    console.error('Error changing language:', error);
    Alert.alert('Error', 'Failed to change language');
  }
};

// Get current language
export const getCurrentLanguage = (): string => {
  return i18n.language;
};

// Check if current language is RTL
export const isRTL = (): boolean => {
  return i18n.language === 'ar';
};

// Initialize on import
initializeI18n();

export default i18n; 