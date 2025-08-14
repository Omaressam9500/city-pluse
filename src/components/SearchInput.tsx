import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS } from '../constants';
import { scale } from '../utils/responsive';

interface SearchInputProps {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  onClear?: () => void;
  isRTL?: boolean;
  style?: any;
  containerStyle?: any;
  autoFocus?: boolean;
  returnKeyType?: 'search' | 'done' | 'go' | 'next' | 'send';
  onSubmitEditing?: () => void;
}

const SearchInput: React.FC<SearchInputProps> = ({
  placeholder = "Search events, cities (e.g., rock, New York)",
  value,
  onChangeText,
  onClear,
  isRTL = false,
  style,
  containerStyle,
  autoFocus = false,
  returnKeyType = 'search',
  onSubmitEditing,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const animatedValue = useRef(new Animated.Value(0)).current;

  // Handle focus animation
  const handleFocus = useCallback(() => {
    setIsFocused(true);
    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [animatedValue]);

  // Handle blur animation
  const handleBlur = useCallback(() => {
    setIsFocused(false);
    Animated.timing(animatedValue, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [animatedValue]);

  // Immediate text change
  const handleTextChange = useCallback((text: string) => {
    onChangeText(text);
  }, [onChangeText]);

  // Handle submit editing
  const handleSubmitEditing = useCallback(() => {
    if (onSubmitEditing) {
      onSubmitEditing();
    }
  }, [onSubmitEditing]);

  // Clear search
  const handleClear = useCallback(() => {
    if (onClear) {
      onClear();
    }
  }, [onClear]);

  // Border color animation
  const borderColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [COLORS.primary + '30', COLORS.primary + '60'],
  });

  // Shadow opacity animation
  const shadowOpacity = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.08, 0.15],
  });

  return (
    <View style={[styles.container, containerStyle]} testID="search-container">
      <Animated.View 
        style={[
          styles.searchInputContainer,
          {
            borderColor,
            shadowOpacity,
          },
          style,
        ]}
        testID="search-input-container"
      >
        <Icon 
          name="search" 
          size={16} 
          color={isFocused ? COLORS.primary : COLORS.textSecondary} 
          style={[
            styles.searchIcon,
            { marginRight: isRTL ? 0 : scale(6), marginLeft: isRTL ? scale(6) : 0 }
          ]}
          testID="search-icon"
        />
        
        <TextInput
          style={[
            styles.searchInput,
            { textAlign: isRTL ? 'right' : 'left' }
          ]}
          placeholder={placeholder}
          placeholderTextColor={COLORS.textSecondary}
          value={value}
          onChangeText={handleTextChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          returnKeyType={returnKeyType}
          onSubmitEditing={handleSubmitEditing}
          autoFocus={autoFocus}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="default"
          textContentType="none"
          spellCheck={false}
          blurOnSubmit={false}
          enablesReturnKeyAutomatically={true}
          testID="search-text-input"
        />
        
        {value.length > 0 && (
          <TouchableOpacity 
            style={[
              styles.clearButton,
              { marginLeft: isRTL ? 0 : scale(6), marginRight: isRTL ? scale(6) : 0 }
            ]} 
            onPress={handleClear}
            activeOpacity={0.7}
            testID="search-clear-button"
          >
            <Icon name="close" size={14} color="#FFFFFF" />
          </TouchableOpacity>
        )}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: scale(16),
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: scale(20),
    borderWidth: 1.5,
    paddingHorizontal: scale(12),
    shadowColor: COLORS.primary,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 6,
    elevation: 3,
  },
  searchIcon: {
    fontSize: scale(16),
  },
  searchInput: {
    flex: 1,
    height: scale(40),
    fontSize: scale(14),
    color: COLORS.text,
    backgroundColor: 'transparent',
    fontWeight: '400',
  },
  clearButton: {
    width: scale(20),
    height: scale(20),
    borderRadius: scale(10),
    backgroundColor: COLORS.primary + '25',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SearchInput; 