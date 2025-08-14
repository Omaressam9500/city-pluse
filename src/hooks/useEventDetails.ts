import { useQuery } from '@tanstack/react-query';
import { EventItem } from '../types';
import searchService from '../services/searchService';

// Query keys for event details
export const eventDetailKeys = {
  all: ['eventDetails'] as const,
  detail: (id: string) => [...eventDetailKeys.all, id] as const,
};

// Hook for fetching event details
export const useEventDetails = (eventId: string) => {
  return useQuery({
    queryKey: eventDetailKeys.detail(eventId),
    queryFn: () => searchService.getEventById(eventId),
    enabled: !!eventId,
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes
  });
}; 