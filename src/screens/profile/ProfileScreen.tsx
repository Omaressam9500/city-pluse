import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, DIMENSIONS } from '../../constants';
import { useI18n } from '../../hooks/useI18n';
import { scale } from '../../utils/responsive';
import keychainService from '../../services/keychainService';
import ReactNativeBiometrics from 'react-native-biometrics';

const ProfileScreen: React.FC = () => {
  const { t, currentLanguage, changeLanguage } = useI18n();
  const [isBiometricEnabled, setIsBiometricEnabled] = useState(false);
  const [isBiometricAvailable, setIsBiometricAvailable] = useState(false);

  useEffect(() => {
    checkBiometricSettings();
  }, []);

  const checkBiometricSettings = async () => {
    try {

      
      // Check if biometric is available
      const rnBiometrics = new ReactNativeBiometrics();
      const { available, biometryType } = await rnBiometrics.isSensorAvailable();
      setIsBiometricAvailable(available);
      

      // Check if biometric is enabled in settings
      const enabled = await keychainService.isBiometricEnabled();
      setIsBiometricEnabled(enabled);
      
      
      // Also check if credentials exist
      const hasCredentials = await keychainService.hasStoredCredentials();
      
    } catch (error) {
      console.error('🔐 ProfileScreen - Error checking biometric settings:', error);
      setIsBiometricAvailable(false);
    }
  };

  const handleLanguageChange = async (language: 'en' | 'ar') => {
    try {
      await changeLanguage(language);
    } catch (error) {
      console.error('Failed to change language:', error);
    }
  };

  const handleBiometricToggle = async (value: boolean) => {
    try {
      
      
      if (value) {
        // Enable biometric - check if credentials exist
        
        const hasCredentials = await keychainService.hasStoredCredentials();
        
        
        if (!hasCredentials) {
          Alert.alert(
            'No Credentials',
            'Please login first to enable biometric authentication.',
            [{ text: 'OK' }]
          );
          return;
        }

        // Test biometric authentication
        
        const rnBiometrics = new ReactNativeBiometrics();
        const { success, error } = await rnBiometrics.simplePrompt({
          promptMessage: 'Enable biometric login',
          cancelButtonText: 'Cancel',
        });

        

        if (success) {
          
          const saved = await keychainService.setBiometricEnabled(true);
          
          
          if (saved) {
            setIsBiometricEnabled(true);
            Alert.alert('Success', 'Biometric authentication enabled!');
          } else {
            Alert.alert('Error', 'Failed to save biometric preference');
          }
        } else {
          
          Alert.alert('Error', 'Biometric authentication test failed');
        }
      } else {
        // Disable biometric
        
        const saved = await keychainService.setBiometricEnabled(false);
        
        
        if (saved) {
          setIsBiometricEnabled(false);
          Alert.alert('Success', 'Biometric authentication disabled!');
        } else {
          Alert.alert('Error', 'Failed to save biometric preference');
        }
      }
    } catch (error) {
      console.error('🔐 ProfileScreen - Error toggling biometric:', error);
      Alert.alert('Error', 'Failed to update biometric settings');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Avatar Section */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarContainer}>
            <Icon name="person" size={50} color={COLORS.primary} />
          </View>
          <Text style={styles.userName}>Omar Essam</Text>
          <Text style={styles.userEmail}>omar.essam@example.com</Text>
        </View>

        {/* Language Switcher */}
        <View style={styles.languageSection}>
          <Text style={styles.sectionTitle}>Language</Text>
          <TouchableOpacity
            style={styles.languageButton}
            onPress={() => handleLanguageChange(currentLanguage === 'en' ? 'ar' : 'en')}
          >
            <Icon 
              name="language" 
              size={20} 
              color={COLORS.primary} 
              style={styles.languageIcon}
            />
            <Text style={styles.languageButtonText}>
              {currentLanguage === 'en' ? 'Switch to Arabic' : 'تغيير إلى الإنجليزية'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Biometric Settings */}
        <View style={styles.biometricSection}>
          <Text style={styles.sectionTitle}>Biometric Authentication</Text>
          <View style={[
            styles.biometricRow,
            isBiometricEnabled ? styles.biometricRowEnabled : styles.biometricRowDisabled
          ]}>
            <View style={styles.biometricInfo}>
              <View style={[
                styles.biometricIconContainer,
                isBiometricEnabled ? styles.biometricIconEnabled : styles.biometricIconDisabled
              ]}>
                <Icon
                  name="fingerprint"
                  size={24}
                  color={isBiometricEnabled ? COLORS.primary : COLORS.textSecondary}
                />
              </View>
              <View style={styles.biometricTextContainer}>
                <Text style={[
                  styles.biometricText,
                  isBiometricEnabled ? styles.biometricTextEnabled : styles.biometricTextDisabled
                ]}>
                  {isBiometricEnabled ? 'Enabled' : 'Disabled'}
                </Text>
        
              </View>
            </View>
            <Switch
              value={isBiometricEnabled}
              onValueChange={handleBiometricToggle}
              trackColor={{ 
                false: COLORS.border + '30', 
                true: COLORS.primary + '25' 
              }}
              thumbColor={isBiometricEnabled ? COLORS.primary : '#FFFFFF'}
              disabled={false}
              style={{ transform: [{ scaleX: 1.1 }, { scaleY: 1.1 }] }}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    padding: DIMENSIONS.padding,
    alignItems: 'center',
    paddingTop: scale(60),
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: scale(60),
  },
  avatarContainer: {
    width: scale(80),
    height: scale(80),
    borderRadius: scale(40),
    backgroundColor: COLORS.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: scale(16),
    shadowColor: COLORS.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  userName: {
    fontSize: scale(20),
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: scale(6),
    textAlign: 'center',
  },
  userEmail: {
    fontSize: scale(14),
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  languageSection: {
    width: '100%',
    maxWidth: scale(250),
  },
  sectionTitle: {
    fontSize: scale(16),
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: scale(12),
    textAlign: 'center',
  },
  languageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: scale(20),
    paddingVertical: scale(12),
    borderRadius: scale(20),
    borderWidth: 1.5,
    borderColor: COLORS.primary + '40',
    backgroundColor: COLORS.surface,
    shadowColor: COLORS.primary,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  languageIcon: {
    marginRight: scale(6),
  },
  languageButtonText: {
    fontSize: scale(14),
    fontWeight: '600',
    color: COLORS.primary,
  },
  biometricSection: {
    width: '100%',
    maxWidth: scale(250),
    marginTop: scale(20),
  },
  biometricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: scale(24),
    paddingVertical: scale(20),
    borderRadius: scale(20),
   
  },
  biometricRowEnabled: {
    backgroundColor: COLORS.primary + '08',
    borderWidth: 0,
  },
  biometricRowDisabled: {
    // backgroundColor: COLORS.surface,
    borderWidth: 0,
  },
  biometricInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  biometricIconContainer: {
   
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(16),
  },
  biometricIconEnabled: {
    backgroundColor: COLORS.primary + '12',
  },
  biometricIconDisabled: {
    backgroundColor: COLORS.textSecondary + '10',
  },
  biometricTextContainer: {
    flex: 1,
  },
  biometricText: {
    fontSize: scale(17),
    fontWeight: '700',
    marginBottom: scale(4),
  },
  biometricTextEnabled: {
    color: COLORS.primary,
  },
  biometricTextDisabled: {
    color: COLORS.text,
  },
  biometricSubtext: {
    fontSize: scale(13),
    color: COLORS.textSecondary,
    lineHeight: scale(18),
  },
});

export default ProfileScreen; 