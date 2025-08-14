import * as Keychain from 'react-native-keychain';

export interface UserCredentials {
  email: string;
  password: string;
}

export interface KeychainData {
  email: string;
  password: string;
  isLoggedIn: boolean;
  lastLoginDate: string;
}

class KeychainService {
  private readonly USER_CREDENTIALS_KEY = 'city_pulse_user_credentials';
  private readonly BIOMETRIC_ENABLED_KEY = 'city_pulse_biometric_enabled';

  /**
   * Save user credentials to keychain
   */
  async saveCredentials(email: string, password: string): Promise<boolean> {
    try {
      const credentials: KeychainData = {
        email,
        password,
        isLoggedIn: true,
        lastLoginDate: new Date().toISOString(),
      };

      await Keychain.setInternetCredentials(
        this.USER_CREDENTIALS_KEY,
        email,
        JSON.stringify(credentials)
      );


      return true;
    } catch (error) {
      console.error('🔐 KeychainService - Error saving credentials:', error);
      return false;
    }
  }

  /**
   * Get user credentials from keychain
   */
  async getCredentials(): Promise<KeychainData | null> {
    try {
      const credentials = await Keychain.getInternetCredentials(this.USER_CREDENTIALS_KEY);
      
      if (credentials && credentials.password) {
        const userData: KeychainData = JSON.parse(credentials.password);
  
        return userData;
      }
      
      return null;
    } catch (error) {
      console.error('🔐 KeychainService - Error getting credentials:', error);
      return null;
    }
  }

  /**
   * Check if user is logged in
   */
  async isLoggedIn(): Promise<boolean> {
    try {
      const credentials = await this.getCredentials();
      return credentials?.isLoggedIn || false;
    } catch (error) {
      console.error('🔐 KeychainService - Error checking login status:', error);
      return false;
    }
  }

  /**
   * Get user email from keychain
   */
  async getUserEmail(): Promise<string | null> {
    try {
      const credentials = await this.getCredentials();
      return credentials?.email || null;
    } catch (error) {
      console.error('🔐 KeychainService - Error getting user email:', error);
      return null;
    }
  }

  /**
   * Update login status
   */
  async updateLoginStatus(isLoggedIn: boolean): Promise<boolean> {
    try {
      const credentials = await this.getCredentials();
      if (credentials) {
        credentials.isLoggedIn = isLoggedIn;
        credentials.lastLoginDate = new Date().toISOString();
        
        await Keychain.setInternetCredentials(
          this.USER_CREDENTIALS_KEY,
          credentials.email,
          JSON.stringify(credentials)
        );

  
        return true;
      }
      return false;
    } catch (error) {
      console.error('🔐 KeychainService - Error updating login status:', error);
      return false;
    }
  }

  /**
   * Clear all stored credentials
   */
  async clearCredentials(): Promise<boolean> {
    if (!this.USER_CREDENTIALS_KEY) {
      console.error('🔐 KeychainService - Invalid credentials key');
      return false;
    }

    try {
      await Keychain.resetInternetCredentials({
        service: this.USER_CREDENTIALS_KEY,
      });

      return true;
    } catch (error) {
      console.error('🔐 KeychainService - Error clearing credentials:', error);
      // Optionally, re-throw specific errors if needed
      return false;
    }
  }

  /**
   * Save biometric enabled preference
   */
  async setBiometricEnabled(enabled: boolean): Promise<boolean> {
    try {
      await Keychain.setInternetCredentials(
        this.BIOMETRIC_ENABLED_KEY,
        'biometric_pref',
        JSON.stringify({ enabled })
      );

      return true;
    } catch (error) {
      console.error('🔐 KeychainService - Error saving biometric preference:', error);
      return false;
    }
  }

  /**
   * Get biometric enabled preference
   */
  async isBiometricEnabled(): Promise<boolean> {
    try {
      const credentials = await Keychain.getInternetCredentials(this.BIOMETRIC_ENABLED_KEY);
      if (credentials && credentials.password) {
        const data = JSON.parse(credentials.password);
        return data.enabled || false;
      }
      return false;
    } catch (error) {
      console.error('🔐 KeychainService - Error getting biometric preference:', error);
      return false;
    }
  }

  /**
   * Validate stored credentials
   */
  async validateCredentials(email: string, password: string): Promise<boolean> {
    try {
      const storedCredentials = await this.getCredentials();
      if (storedCredentials) {
        return storedCredentials.email === email && storedCredentials.password === password;
      }
      return false;
    } catch (error) {
      console.error('🔐 KeychainService - Error validating credentials:', error);
      return false;
    }
  }

  /**
   * Auto-login with stored credentials
   */
  async autoLogin(): Promise<KeychainData | null> {
    try {
      const credentials = await this.getCredentials();
      if (credentials && credentials.isLoggedIn) {
  
        return credentials;
      }
      return null;
    } catch (error) {
      console.error('🔐 KeychainService - Error during auto-login:', error);
      return null;
    }
  }

  /**
   * Check if credentials exist in keychain
   */
  async hasStoredCredentials(): Promise<boolean> {
    try {
      const credentials = await this.getCredentials();
      return credentials != null; // Checks for both null and undefined
    } catch (error) {
      console.error('🔐 KeychainService - Error checking stored credentials:', error);
      // Consider if you want to re-throw for certain error types
      return false;
    }
  }
}

export const keychainService = new KeychainService();
export default keychainService; 