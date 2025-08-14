import { useState, useCallback } from 'react';
import { useInfiniteQuery, useQueryClient } from '@tanstack/react-query';
import { EventItem, SearchParams } from '../types';
import searchService from '../services/searchService';
import storageService from '../services/storage';
import flashMessage from '../services/flashMessage';

// Query keys
export const eventKeys = {
  search: (params: SearchParams) => ['events', 'search', params] as const,
  favorites: () => ['events', 'favorites'] as const,
};

// Search events with infinite pagination
export const useEvents = () => {
  const [searchParams, setSearchParams] = useState<SearchParams>({});
  const queryClient = useQueryClient();

  // Infinite query for pagination
  const infiniteQuery = useInfiniteQuery({
    queryKey: eventKeys.search(searchParams),
    queryFn: async ({ pageParam = 1 }) => {
      const response = await searchService.searchEvents(searchParams, pageParam, 10);
      return response;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      return lastPage.pagination.hasNextPage ? lastPage.pagination.currentPage + 1 : undefined;
    },
    enabled: true, // Always enabled to show default list
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Toggle favorite (local storage only)
  const toggleFavorite = useCallback(async (event: EventItem) => {
    try {
      if (event.isFavorite) {
        await storageService.removeFromFavorites(event.id);
        flashMessage.showSuccess('Removed from favorites');
      } else {
        await storageService.addToFavorites(event);
        flashMessage.showSuccess('Added to favorites');
      }
      // Invalidate search queries to refresh the list
      queryClient.invalidateQueries({ queryKey: ['events', 'search'] });
    } catch (error) {
      console.error('Error toggling favorite:', error);
      flashMessage.showError('Failed to update favorites');
    }
  }, [queryClient]);

  // Search events
  const searchEvents = useCallback((params: SearchParams) => {
    setSearchParams(params);
  }, []);

  // Load more events
  const loadMore = useCallback(() => {
    if (infiniteQuery.hasNextPage && !infiniteQuery.isFetchingNextPage) {
      infiniteQuery.fetchNextPage();
    }
  }, [infiniteQuery.hasNextPage, infiniteQuery.isFetchingNextPage, infiniteQuery.fetchNextPage]);

  // Get all events from all pages
  const allEvents = infiniteQuery.data?.pages.flatMap(page => page.events) || [];

  return {
    // Search state
    searchParams,
    searchEvents,
    
    // Search results
    events: allEvents,
    pagination: infiniteQuery.data?.pages[infiniteQuery.data.pages.length - 1]?.pagination,
    isLoading: infiniteQuery.isLoading,
    isError: infiniteQuery.isError,
    error: infiniteQuery.error,
    isFetchingNextPage: infiniteQuery.isFetchingNextPage,
    hasNextPage: infiniteQuery.hasNextPage,
    
    // Pagination controls
    loadMore,
    
    // Favorites
    toggleFavorite,
    
    // Refresh
    refetch: infiniteQuery.refetch,
  };
}; 