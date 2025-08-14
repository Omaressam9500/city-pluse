import React from 'react';
import { render } from 'react-native-testing-library';
import SearchInput from '../SearchInput';

// Mock the scale function
jest.mock('../../utils/responsive', () => ({
  scale: jest.fn((value) => value),
}));

// Mock the COLORS constant
jest.mock('../../constants', () => ({
  COLORS: {
    primary: '#007AFF',
    text: '#000000',
    textSecondary: '#666666',
    surface: '#FFFFFF',
    border: '#E5E5E5',
  },
}));

// Mock react-native-vector-icons
jest.mock('react-native-vector-icons/MaterialIcons', () => 'Icon');

describe('SearchInput Component', () => {
  const defaultProps = {
    value: '',
    onChangeText: jest.fn(),
    onClear: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Rendering', () => {
    it('renders with initial value', () => {
      const initialValue = 'test search';
      const { getByDisplayValue } = render(
        <SearchInput {...defaultProps} value={initialValue} />
      );

      expect(getByDisplayValue(initialValue)).toBeTruthy();
    });

    it('renders clear button when value is not empty', () => {
      const { getByTestId } = render(
        <SearchInput {...defaultProps} value="test" />
      );

      expect(getByTestId('search-clear-button')).toBeTruthy();
    });

    it('does not render clear button when value is empty', () => {
      const { queryByTestId } = render(
        <SearchInput {...defaultProps} value="" />
      );

      expect(queryByTestId('search-clear-button')).toBeNull();
    });

    it('renders search icon', () => {
      const { getByTestId } = render(
        <SearchInput {...defaultProps} />
      );

      expect(getByTestId('search-icon')).toBeTruthy();
    });
  });

  describe('Component Structure', () => {
    it('renders container with test ID', () => {
      const { getByTestId } = render(
        <SearchInput {...defaultProps} />
      );

      expect(getByTestId('search-container')).toBeTruthy();
    });

    it('renders input container with test ID', () => {
      const { getByTestId } = render(
        <SearchInput {...defaultProps} />
      );

      expect(getByTestId('search-input-container')).toBeTruthy();
    });

    it('renders text input with test ID', () => {
      const { getByTestId } = render(
        <SearchInput {...defaultProps} />
      );

      expect(getByTestId('search-text-input')).toBeTruthy();
    });
  });

  describe('Props Validation', () => {
    it('accepts custom placeholder prop', () => {
      const customPlaceholder = 'Custom search placeholder';
      const { getByTestId } = render(
        <SearchInput {...defaultProps} placeholder={customPlaceholder} />
      );

      expect(getByTestId('search-text-input')).toBeTruthy();
    });

    it('accepts isRTL prop', () => {
      const { getByTestId } = render(
        <SearchInput {...defaultProps} isRTL={true} />
      );

      expect(getByTestId('search-container')).toBeTruthy();
    });

    it('accepts autoFocus prop', () => {
      const { getByTestId } = render(
        <SearchInput {...defaultProps} autoFocus={true} />
      );

      expect(getByTestId('search-text-input')).toBeTruthy();
    });

    it('accepts returnKeyType prop', () => {
      const { getByTestId } = render(
        <SearchInput {...defaultProps} returnKeyType="search" />
      );

      expect(getByTestId('search-text-input')).toBeTruthy();
    });
  });
}); 