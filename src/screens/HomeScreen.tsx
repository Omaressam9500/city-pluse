import React, { useState, useCallback, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Animated,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS } from '../constants';
import { useI18n } from '../hooks/useI18n';
import { useEvents } from '../hooks/useEvents';
import { EventItem } from '../types';
import { scale } from '../utils/responsive';
import EventCard from '../components/EventCard';
import SearchInput from '../components/SearchInput';

const HomeScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t, isRTL } = useI18n();
  
  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  
  // Use the events hook
  const {
    events,
    pagination,
    isLoading,
    isError,
    error,
    isFetchingNextPage,
    hasNextPage,
    searchEvents,
    toggleFavorite,
    loadMore,
    refetch,
  } = useEvents();

  // Clear search
  const clearSearch = useCallback(() => {
    setSearchQuery('');
    searchEvents({});
  }, [searchEvents]);
  
  // Scroll to top functionality
  const flatListRef = useRef<FlatList>(null);
  const scrollY = useRef(new Animated.Value(0)).current;
  const [showScrollToTop, setShowScrollToTop] = useState(false);

  // Handle text change with debounce
  const handleTextChange = useCallback((text: string) => {
    setSearchQuery(text);
    
    const params: any = {};
    if (text.trim()) {
      const searchTerms = text.trim().split(',').map(term => term.trim());
      if (searchTerms.length >= 2) {
        params.keyword = searchTerms[0];
        params.city = searchTerms[1];
      } else {
        params.keyword = text.trim();
      }
    }
    

    searchEvents(params);
  }, [searchEvents]);

  // Load more events (pagination)
  const handleLoadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      loadMore();
    }
  }, [hasNextPage, isFetchingNextPage, loadMore]);

  // Handle scroll events
  const handleScroll = useCallback((event: any) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    scrollY.setValue(offsetY);
    
    // Show scroll to top button when scrolled down
    if (offsetY > 200) {
      setShowScrollToTop(true);
    } else {
      setShowScrollToTop(false);
    }
  }, [scrollY]);

  // Scroll to top function
  const scrollToTop = useCallback(() => {
    flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
  }, []);

  // Event handlers
  const handleEventPress = useCallback((event: EventItem) => {
    (navigation as any).navigate('EventDetails', { event });
  }, [navigation]);

  const handleFavoritePress = useCallback((event: EventItem) => {
    toggleFavorite(event);
  }, [toggleFavorite]);

  // Create styles with RTL support
  const styles = createStyles(isRTL);

  // Render search bar
  const renderSearchBar = () => (
    <SearchInput
      value={searchQuery}
      onChangeText={handleTextChange}
      onClear={clearSearch}
      isRTL={isRTL}
      placeholder="Search events, cities (e.g., rock, New York)"
    />
  );

  // Render event item
  const renderEventItem = ({ item }: { item: EventItem }) => (
    <EventCard
      item={item}
      onPress={handleEventPress}
      onFavoritePress={handleFavoritePress}
      isRTL={isRTL}
    />
  );

  // Render footer (loading indicator for pagination)
  const renderFooter = () => {
    if (!isFetchingNextPage) return null;
    return (
      <View style={styles.loadingFooter}>
        <ActivityIndicator size="small" color={COLORS.primary} />
        <Text style={styles.loadingText}>{t('common.loading')}</Text>
      </View>
    );
  };

  // Render empty state
  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Icon name="event-busy" size={64} color={COLORS.textSecondary} />
      <Text style={styles.emptyTitle}>{t('home.noEventsFound')}</Text>
             <Text style={styles.emptySubtitle}>
         {searchQuery 
           ? t('home.tryDifferentSearch')
           : t('home.noEventsAvailable')
         }
       </Text>
      <TouchableOpacity style={styles.refreshButton} onPress={() => refetch()}>
        <Icon name="refresh" size={20} color="#FFFFFF" />
        <Text style={styles.refreshButtonText}>{t('common.refresh')}</Text>
      </TouchableOpacity>
    </View>
  );

  // Render error state
  const renderErrorState = () => (
    <View style={styles.errorContainer}>
      <Icon name="error-outline" size={64} color={COLORS.error} />
      <Text style={styles.errorTitle}>{t('common.error')}</Text>
      <Text style={styles.errorMessage}>{error?.message || t('common.somethingWentWrong')}</Text>
      <TouchableOpacity style={styles.retryButton} onPress={() => refetch()}>
        <Icon name="refresh" size={20} color="#FFFFFF" />
        <Text style={styles.retryButtonText}>{t('common.retry')}</Text>
      </TouchableOpacity>
    </View>
  );

  // Render floating scroll to top button
  const renderScrollToTopButton = () => {
    if (!showScrollToTop) return null;
    
    return (
      <Animated.View style={[styles.scrollToTopButton, { opacity: scrollY.interpolate({
        inputRange: [200, 300],
        outputRange: [0, 1],
        extrapolate: 'clamp',
      })}]}>
        <TouchableOpacity
          style={styles.scrollToTopButtonInner}
          onPress={scrollToTop}
          activeOpacity={0.8}
        >
          <Icon name="keyboard-arrow-up" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        {renderSearchBar()}
        
        {isError ? (
          renderErrorState()
        ) : (
          <FlatList
            ref={flatListRef}
            data={events}
            renderItem={renderEventItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.eventsList}
            showsVerticalScrollIndicator={false}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.1}
            onScroll={handleScroll}
            scrollEventThrottle={16}
            ListFooterComponent={renderFooter}
            ListEmptyComponent={!isLoading ? renderEmptyState : null}
            refreshing={isLoading}
            onRefresh={refetch}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
          />
        )}
        
        {renderScrollToTopButton()}
        
        {/* Pagination Info */}
        {pagination && events.length > 0 && (
          <View style={styles.paginationInfo}>
            <Text style={styles.paginationText}>
              {t('home.showingResults', {
                current: pagination.currentPage,
                total: pagination.totalPages,
                items: pagination.totalItems
              })}
            </Text>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const createStyles = (isRTL: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: 44, // iOS safe area
  },
  keyboardAvoidingView: {
    flex: 1,
  },

  cityInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: scale(16),
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: scale(12),
    marginTop: scale(8),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  cityInput: {
    flex: 1,
    height: scale(48),
    fontSize: scale(14),
    color: COLORS.text,
    backgroundColor: 'transparent',
  },
  searchButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: scale(8),
    paddingHorizontal: scale(12),
  },
  searchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: scale(16),
    paddingVertical: scale(12),
    borderRadius: scale(8),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchButtonText: {
    fontSize: scale(14),
    color: '#FFFFFF',
    fontWeight: '600',
    marginLeft: scale(8),
  },
  clearSearchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.textSecondary,
    paddingHorizontal: scale(16),
    paddingVertical: scale(12),
    borderRadius: scale(8),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  clearSearchButtonText: {
    fontSize: scale(14),
    color: '#FFFFFF',
    fontWeight: '600',
    marginLeft: scale(8),
  },
  eventsList: {
    padding: scale(12),
  },
  loadingFooter: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: scale(10),
  },
  loadingText: {
    fontSize: scale(12),
    color: COLORS.textSecondary,
    marginLeft: isRTL ? 0 : scale(8),
    marginRight: isRTL ? scale(8) : 0,
    textAlign: isRTL ? 'right' : 'left',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: scale(48),
  },
  emptyTitle: {
    fontSize: scale(18),
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: scale(8),
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: scale(14),
    color: COLORS.textSecondary,
    textAlign: 'center',
    paddingHorizontal: scale(16),
    marginBottom: scale(20),
  },
  refreshButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: scale(20),
    paddingVertical: scale(12),
    borderRadius: scale(8),
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  refreshButtonText: {
    fontSize: scale(14),
    color: '#FFFFFF',
    fontWeight: '600',
    marginLeft: isRTL ? 0 : scale(8),
    marginRight: isRTL ? scale(8) : 0,
    textAlign: isRTL ? 'right' : 'left',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: scale(48),
  },
  errorTitle: {
    fontSize: scale(18),
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: scale(8),
    textAlign: 'center',
  },
  errorMessage: {
    fontSize: scale(14),
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: scale(16),
    paddingHorizontal: scale(16),
  },
  retryButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: scale(20),
    paddingVertical: scale(12),
    borderRadius: scale(8),
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  retryButtonText: {
    fontSize: scale(14),
    color: '#FFFFFF',
    fontWeight: '600',
    marginLeft: isRTL ? 0 : scale(8),
    marginRight: isRTL ? scale(8) : 0,
    textAlign: isRTL ? 'right' : 'left',
  },
  paginationInfo: {
    padding: scale(12),
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  paginationText: {
    fontSize: scale(12),
    color: COLORS.textSecondary,
    textAlign: isRTL ? 'right' : 'left',
  },
  scrollToTopButton: {
    position: 'absolute',
    bottom: scale(80),
    right: scale(20),
    zIndex: 1000,
  },
  scrollToTopButtonInner: {
    width: scale(50),
    height: scale(50),
    borderRadius: scale(25),
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});

export default HomeScreen; 