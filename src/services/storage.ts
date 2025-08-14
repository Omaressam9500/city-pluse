import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants';
import { User, EventItem } from '../types';

class StorageService {
  // User data
  async saveUserData(user: User): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user));
    } catch (error) {
      console.error('Error saving user data:', error);
      throw error;
    }
  }

  async getUserData(): Promise<User | null> {
    try {
      const userData = await AsyncStorage.getItem(STORAGE_KEYS.USER_DATA);
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Error getting user data:', error);
      return null;
    }
  }

  // Favorite events
  async saveFavoriteEvents(events: EventItem[]): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.FAVORITE_EVENTS, JSON.stringify(events));
    } catch (error) {
      console.error('Error saving favorite events:', error);
      throw error;
    }
  }

  async getFavoriteEvents(): Promise<EventItem[]> {
    try {
      const events = await AsyncStorage.getItem(STORAGE_KEYS.FAVORITE_EVENTS);
      return events ? JSON.parse(events) : [];
    } catch (error) {
      console.error('Error getting favorite events:', error);
      return [];
    }
  }

  async addToFavorites(event: EventItem): Promise<void> {
    try {
      // Add to favorite events
      const favorites = await this.getFavoriteEvents();
      const exists = favorites.find(fav => fav.id === event.id);
      if (!exists) {
        favorites.push(event);
        await this.saveFavoriteEvents(favorites);
      }

      // Add to favorite IDs
      const favoriteIds = await this.getFavoriteIds();
      if (!favoriteIds.includes(event.id)) {
        favoriteIds.push(event.id);
        await this.saveFavoriteIds(favoriteIds);
      }
    } catch (error) {
      console.error('Error adding to favorites:', error);
      throw error;
    }
  }

  async removeFromFavorites(eventId: string): Promise<void> {
    try {
      // Remove from favorite events
      const favorites = await this.getFavoriteEvents();
      const filtered = favorites.filter(fav => fav.id !== eventId);
      await this.saveFavoriteEvents(filtered);

      // Remove from favorite IDs
      const favoriteIds = await this.getFavoriteIds();
      const filteredIds = favoriteIds.filter(id => id !== eventId);
      await this.saveFavoriteIds(filteredIds);
    } catch (error) {
      console.error('Error removing from favorites:', error);
      throw error;
    }
  }

  async isFavorite(eventId: string): Promise<boolean> {
    try {
      const favorites = await this.getFavoriteEvents();
      return favorites.some(fav => fav.id === eventId);
    } catch (error) {
      console.error('Error checking favorite status:', error);
      return false;
    }
  }

  async getFavoriteIds(): Promise<string[]> {
    try {
      const favoriteIds = await AsyncStorage.getItem(STORAGE_KEYS.FAVORITE_IDS);
      return favoriteIds ? JSON.parse(favoriteIds) : [];
    } catch (error) {
      console.error('Error getting favorite IDs:', error);
      return [];
    }
  }

  async saveFavoriteIds(ids: string[]): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.FAVORITE_IDS, JSON.stringify(ids));
    } catch (error) {
      console.error('Error saving favorite IDs:', error);
      throw error;
    }
  }

  // Language
  async saveLanguage(language: 'en' | 'ar'): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.LANGUAGE, language);
    } catch (error) {
      console.error('Error saving language:', error);
      throw error;
    }
  }

  async getLanguage(): Promise<'en' | 'ar'> {
    try {
      const language = await AsyncStorage.getItem(STORAGE_KEYS.LANGUAGE);
      return (language as 'en' | 'ar') || 'en';
    } catch (error) {
      console.error('Error getting language:', error);
      return 'en';
    }
  }

  // Theme
  async saveTheme(theme: 'light' | 'dark'): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch (error) {
      console.error('Error saving theme:', error);
      throw error;
    }
  }

  async getTheme(): Promise<'light' | 'dark'> {
    try {
      const theme = await AsyncStorage.getItem(STORAGE_KEYS.THEME);
      return (theme as 'light' | 'dark') || 'light';
    } catch (error) {
      console.error('Error getting theme:', error);
      return 'light';
    }
  }

  // Clear all data
  async clearAll(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.USER_DATA,
        STORAGE_KEYS.FAVORITE_EVENTS,
        STORAGE_KEYS.LANGUAGE,
        STORAGE_KEYS.THEME,
      ]);
    } catch (error) {
      console.error('Error clearing storage:', error);
      throw error;
    }
  }
}

export default new StorageService(); 