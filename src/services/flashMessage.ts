import { showMessage, hideMessage, MessageOptions } from 'react-native-flash-message';
import { COLORS } from '../constants';

export interface FlashMessageConfig extends MessageOptions {
  type?: 'success' | 'danger' | 'warning' | 'info';
  title?: string;
  message: string;
  duration?: number;
}

class FlashMessageService {
  // Success message
  showSuccess(message: string, title?: string, duration: number = 3000) {
    showMessage({
      message: title || 'Success',
      description: message,
      type: 'success',
      duration,
      backgroundColor: COLORS.success,
      color: COLORS.surface,
      icon: 'success',
    });
  }

  // Error message
  showError(message: string, title?: string, duration: number = 4000) {
    showMessage({
      message: title || 'Error',
      description: message,
      type: 'danger',
      duration,
      backgroundColor: COLORS.error,
      color: COLORS.surface,
      icon: 'danger',
    });
  }

  // Warning message
  showWarning(message: string, title?: string, duration: number = 3500) {
    showMessage({
      message: title || 'Warning',
      description: message,
      type: 'warning',
      duration,
      backgroundColor: COLORS.warning,
      color: COLORS.text,
      icon: 'warning',
    });
  }

  // Info message
  showInfo(message: string, title?: string, duration: number = 3000) {
    showMessage({
      message: title || 'Info',
      description: message,
      type: 'info',
      duration,
      backgroundColor: COLORS.info,
      color: COLORS.surface,
      icon: 'info',
    });
  }

  // Custom message
  showCustom(config: FlashMessageConfig) {
    showMessage({
      duration: 3000,
      ...config,
    });
  }

  // Hide current message
  hide() {
    hideMessage();
  }

  // API Error handler
  showApiError(error: any, title?: string) {
    let message = 'An unexpected error occurred';
    
    if (error?.response?.data?.message) {
      message = error.response.data.message;
    } else if (error?.message) {
      message = error.message;
    } else if (typeof error === 'string') {
      message = error;
    }

    this.showError(message, title || 'API Error');
  }

  // Network Error handler
  showNetworkError() {
    this.showError(
      'Please check your internet connection and try again',
      'Network Error'
    );
  }

  // Validation Error handler
  showValidationError(message: string) {
    this.showWarning(message, 'Validation Error');
  }

  // Success handlers for common actions
  showAddedToFavorites() {
    this.showSuccess('Event added to favorites', 'Success');
  }

  showRemovedFromFavorites() {
    this.showSuccess('Event removed from favorites', 'Success');
  }

  showProfileUpdated() {
    this.showSuccess('Profile updated successfully', 'Success');
  }

  showLanguageChanged() {
    this.showSuccess('Language changed successfully', 'Success');
  }

  showThemeChanged() {
    this.showSuccess('Theme changed successfully', 'Success');
  }

  showLoggedOut() {
    this.showInfo('You have been logged out', 'Logout');
  }
}

export default new FlashMessageService(); 