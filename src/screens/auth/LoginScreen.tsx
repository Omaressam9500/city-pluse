import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  Alert,
  Animated,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import ReactNativeBiometrics from 'react-native-biometrics';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../../constants';
import { useI18n } from '../../hooks/useI18n';
import { scale } from '../../utils/responsive';
import keychainService from '../../services/keychainService';

const { width, height } = Dimensions.get('window');

const LoginScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t, isRTL } = useI18n();
  
  // State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isBiometricAvailable, setIsBiometricAvailable] = useState(false);
  
  // Animations
  const fadeAnim = new Animated.Value(0);
  const slideAnim = new Animated.Value(50);
  const logoScale = new Animated.Value(0.8);

  useEffect(() => {
    // Check biometric availability
    checkBiometricAvailability();
    
    // Start animations
    startAnimations();
    
    // Check for stored credentials and auto-login with a small delay
    const timer = setTimeout(() => {
      checkStoredCredentials();
    }, 500);
    
    return () => clearTimeout(timer);
  }, [isBiometricAvailable]);

  const checkBiometricAvailability = async () => {
    try {
      
      const rnBiometrics = new ReactNativeBiometrics();
      const { available, biometryType } = await rnBiometrics.isSensorAvailable();
      setIsBiometricAvailable(available);
      
    } catch (error) {
      console.error('🔐 Error checking biometric availability:', error);
      setIsBiometricAvailable(false);
    }
  };

  const checkStoredCredentials = async () => {
    try {
      
      
      // Check biometric availability first
      if (!isBiometricAvailable) {
        
        return;
      }
      
      const hasCredentials = await keychainService.hasStoredCredentials();
      
      
      if (!hasCredentials) {
        
        return;
      }
      
      const isBiometricEnabled = await keychainService.isBiometricEnabled();
      
      
      if (hasCredentials && isBiometricEnabled && isBiometricAvailable) {
        
        // Auto-login with biometric
        handleBiometricLogin();
      } else if (hasCredentials) {
        
        // Show stored email
        const storedEmail = await keychainService.getUserEmail();
        if (storedEmail) {
          setEmail(storedEmail);
        }
      }
    } catch (error) {
      console.error('🔐 Error checking stored credentials:', error);
      // Don't crash the app, just log the error
    }
  };

  const startAnimations = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(logoScale, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setIsLoading(true);
    
    try {
      // Save credentials to keychain
      const saved = await keychainService.saveCredentials(email, password);
      if (saved) {

      }
      
      // Simulate API call
      setTimeout(() => {
        setIsLoading(false);
        // Navigate to Home
        (navigation as any).navigate('Home');
      }, 1500);
    } catch (error) {
      setIsLoading(false);
      Alert.alert('Error', 'Failed to save credentials');
    }
  };

  const handleBiometricLogin = async () => {
    try {
      
      setIsLoading(true);
      
      const rnBiometrics = new ReactNativeBiometrics();
      const { success, error } = await rnBiometrics.simplePrompt({
        promptMessage: 'Confirm biometric login',
        cancelButtonText: 'Cancel',
      });

      

      if (success) {
        
        // Get stored credentials and validate
        const storedCredentials = await keychainService.getCredentials();
        if (storedCredentials) {
          
          // Simulate API call
          setTimeout(() => {
            setIsLoading(false);
            // Navigate to Home
            (navigation as any).navigate('Home');
          }, 1000);
        } else {

          setIsLoading(false);
          Alert.alert('Error', 'No stored credentials found');
        }
      } else {
        
        setIsLoading(false);
        Alert.alert('Error', 'Biometric authentication failed');
      }
    } catch (error) {
      console.error('🔐 Error in biometric login:', error);
      setIsLoading(false);
      Alert.alert('Error', 'Biometric authentication not available');
    }
  };

  const handleSkipLogin = () => {
    (navigation as any).navigate('Home');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <Animated.View 
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }
          ]}
        >
          {/* Logo Section */}
          <Animated.View 
            style={[
              styles.logoSection,
              { transform: [{ scale: logoScale }] }
            ]}
          >
            <View style={styles.logoContainer}>
              <Icon name="event" size={scale(60)} color={COLORS.primary} />
            </View>
            <Text style={styles.appName}>City Pulse</Text>
            <Text style={styles.appSubtitle}>Local Events Explorer</Text>
          </Animated.View>

          {/* Login Form */}
          <View style={styles.formSection}>
            <Text style={styles.welcomeText}>Welcome Back!</Text>
            <Text style={styles.subtitleText}>Sign in to continue</Text>

            {/* Email Input */}
            <View style={styles.inputContainer}>
              <Icon name="email" size={20} color={COLORS.textSecondary} style={styles.inputIcon} />
              <TextInput
                style={[styles.input, { textAlign: isRTL ? 'right' : 'left' }]}
                placeholder="Email address"
                placeholderTextColor={COLORS.textSecondary}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            {/* Password Input */}
            <View style={styles.inputContainer}>
              <Icon name="lock" size={20} color={COLORS.textSecondary} style={styles.inputIcon} />
              <TextInput
                style={[styles.input, { textAlign: isRTL ? 'right' : 'left' }]}
                placeholder="Password"
                placeholderTextColor={COLORS.textSecondary}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={() => setShowPassword(!showPassword)}
              >
                <Icon 
                  name={showPassword ? 'visibility' : 'visibility-off'} 
                  size={20} 
                  color={COLORS.textSecondary} 
                />
              </TouchableOpacity>
            </View>

            {/* Login Button */}
            <TouchableOpacity
              style={[styles.loginButton, isLoading && styles.loginButtonDisabled]}
              onPress={handleLogin}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              {isLoading ? (
                <View style={styles.loadingContainer}>
                  <Icon name="hourglass-empty" size={20} color="#FFFFFF" />
                  <Text style={styles.loadingText}>Signing in...</Text>
                </View>
              ) : (
                <Text style={styles.loginButtonText}>Sign In</Text>
              )}
            </TouchableOpacity>

            {/* Biometric Login */}
            {isBiometricAvailable && (
              <TouchableOpacity
                style={styles.biometricButton}
                onPress={handleBiometricLogin}
                disabled={isLoading}
                activeOpacity={0.8}
              >
                <Icon name="fingerprint" size={24} color={COLORS.primary} />
                <Text style={styles.biometricButtonText}>Sign in with Biometric</Text>
              </TouchableOpacity>
            )}

            {/* Skip Login */}
            <TouchableOpacity
              style={styles.skipButton}
              onPress={handleSkipLogin}
              disabled={isLoading}
            >
              <Text style={styles.skipButtonText}>Continue as Guest</Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Don't have an account?{' '}
              <Text style={styles.linkText}>Sign up</Text>
            </Text>
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: scale(24),
    justifyContent: 'center',
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: scale(60),
  },
  logoContainer: {
    width: scale(100),
    height: scale(100),
    borderRadius: scale(50),
    backgroundColor: COLORS.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: scale(16),
    shadowColor: COLORS.primary,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  appName: {
    fontSize: scale(28),
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: scale(4),
  },
  appSubtitle: {
    fontSize: scale(16),
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  formSection: {
    marginBottom: scale(40),
  },
  welcomeText: {
    fontSize: scale(24),
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: scale(8),
    textAlign: 'center',
  },
  subtitleText: {
    fontSize: scale(16),
    color: COLORS.textSecondary,
    marginBottom: scale(32),
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: scale(12),
    borderWidth: 1.5,
    borderColor: COLORS.border,
    paddingHorizontal: scale(16),
    marginBottom: scale(16),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  inputIcon: {
    marginRight: scale(12),
  },
  input: {
    flex: 1,
    height: scale(50),
    fontSize: scale(16),
    color: COLORS.text,
    backgroundColor: 'transparent',
  },
  eyeIcon: {
    padding: scale(4),
  },
  loginButton: {
    backgroundColor: COLORS.primary,
    borderRadius: scale(12),
    height: scale(50),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: scale(16),
    shadowColor: COLORS.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  loginButtonDisabled: {
    opacity: 0.7,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: scale(16),
    fontWeight: '600',
    marginLeft: scale(8),
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: scale(16),
    fontWeight: '600',
  },
  biometricButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: scale(12),
    height: scale(50),
    borderWidth: 1.5,
    borderColor: COLORS.primary + '30',
    marginBottom: scale(16),
  },
  biometricButtonText: {
    color: COLORS.primary,
    fontSize: scale(16),
    fontWeight: '600',
    marginLeft: scale(8),
  },
  skipButton: {
    alignItems: 'center',
    paddingVertical: scale(12),
  },
  skipButtonText: {
    color: COLORS.textSecondary,
    fontSize: scale(14),
    fontWeight: '500',
  },
  footer: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: scale(14),
    color: COLORS.textSecondary,
  },
  linkText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
});

export default LoginScreen; 