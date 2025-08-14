import { EventItem, SearchParams, SearchResponse } from '../types';
import { EventsServices } from './eventServices';
import storageService from './storage';

class SearchService {
  async searchEvents(params: SearchParams, page: number = 1, limit: number = 10): Promise<SearchResponse> {
    

    try {
      // Extract keyword and city from params
      const keyword = params.keyword || '';
      const city = params.city || '';



      // Call the real API with pagination
      const rawResponse = await EventsServices.getEvents(keyword, city, page, limit);



      // Extract events from Ticketmaster response structure
      const events = rawResponse._embedded?.events || [];


      // Get favorite IDs to mark events
      const favoriteIds = await storageService.getFavoriteIds();


      // Map Ticketmaster events to our EventItem format
      const mappedEvents = events.map((event: any) => ({
        id: event.id,
        name: event.name,
        description: event.info || event.pleaseNote || '',
        date: event.dates?.start?.localDate || '',
        time: event.dates?.start?.localTime || '',
        venue: {
          name: event._embedded?.venues?.[0]?.name || 'Unknown Venue',
          address: event._embedded?.venues?.[0]?.address?.line1 || '',
          city: event._embedded?.venues?.[0]?.city?.name || '',
          country: event._embedded?.venues?.[0]?.country?.name || '',
          latitude: event._embedded?.venues?.[0]?.location?.latitude,
          longitude: event._embedded?.venues?.[0]?.location?.longitude,
        },
        image: event.images?.find((img: any) => img.ratio === '16_9')?.url || 
               event.images?.[0]?.url || '',
        price: event.priceRanges?.[0] ? {
          min: event.priceRanges[0].min,
          max: event.priceRanges[0].max,
          currency: event.priceRanges[0].currency || 'USD',
        } : undefined,
        category: event.classifications?.[0]?.segment?.name || 
                 event.classifications?.[0]?.genre?.name || 
                 'Other',
        isFavorite: favoriteIds.includes(event.id),
      }));



      // Use server-side pagination info from API response
      const totalItems = rawResponse.page?.totalElements || mappedEvents.length;
      const totalPages = rawResponse.page?.totalPages || Math.ceil(totalItems / limit);
      const currentPageFromAPI = rawResponse.page?.number || page;

      const response = {
        events: mappedEvents, // Return all events from this page
        pagination: {
          currentPage: currentPageFromAPI + 1, // API uses 0-based indexing
          totalPages,
          totalItems,
          itemsPerPage: limit,
          hasNextPage: currentPageFromAPI < totalPages - 1,
          hasPreviousPage: currentPageFromAPI > 0,
        },
      };


      return response;

    } catch (error) {
      console.error('🔍 SearchService - API Error:', error);
      
      // Return empty response on error
      return {
        events: [],
        pagination: {
          currentPage: page,
          totalPages: 0,
          totalItems: 0,
          itemsPerPage: limit,
          hasNextPage: false,
          hasPreviousPage: false,
        },
      };
    }
  }

  async getEventById(id: string): Promise<EventItem | null> {
    try {

      const rawEvent = await EventsServices.getEventDetails(id);



      // Check if this event is in favorites
      const favoriteIds = await storageService.getFavoriteIds();
      const isFavorite = favoriteIds.includes(id);

      // Map Ticketmaster event details to our EventItem format
      const mappedEvent: EventItem = {
        id: rawEvent.id,
        name: rawEvent.name,
        description: rawEvent.info || rawEvent.pleaseNote || '',
        date: rawEvent.dates?.start?.localDate || '',
        time: rawEvent.dates?.start?.localTime || '',
        venue: {
          name: rawEvent._embedded?.venues?.[0]?.name || 'Unknown Venue',
          address: rawEvent._embedded?.venues?.[0]?.address?.line1 || '',
          city: rawEvent._embedded?.venues?.[0]?.city?.name || '',
          country: rawEvent._embedded?.venues?.[0]?.country?.name || '',
          latitude: rawEvent._embedded?.venues?.[0]?.location?.latitude,
          longitude: rawEvent._embedded?.venues?.[0]?.location?.longitude,
        },
        image: rawEvent.images?.find((img: any) => img.ratio === '16_9')?.url || 
               rawEvent.images?.[0]?.url || '',
        price: rawEvent.priceRanges?.[0] ? {
          min: rawEvent.priceRanges[0].min,
          max: rawEvent.priceRanges[0].max,
          currency: rawEvent.priceRanges[0].currency || 'USD',
        } : undefined,
        category: rawEvent.classifications?.[0]?.segment?.name || 
                 rawEvent.classifications?.[0]?.genre?.name || 
                 'Other',
        isFavorite: isFavorite,
      };


      return mappedEvent;
    } catch (error) {
      console.error('🔍 SearchService - Error getting event details:', error);
      return null;
    }
  }

  async getEventsByCategory(category: string, page: number = 1, limit: number = 10): Promise<SearchResponse> {
    // Use the same search method but with category as keyword
    return this.searchEvents({ keyword: category }, page, limit);
  }
}

export const searchService = new SearchService();
export default searchService; 