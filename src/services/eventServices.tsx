import { createAxiosInstance } from "../config/axiosConfig";
import { API_ENDPOINTS, API_URLS } from "../constants/ApiConstants";
import { EventItem } from "../types";

export const EventsServices = {
    async getEvents(keyword: string, city: string, page: number = 1, size: number = 10): Promise<any> {
        try {
            const response = await createAxiosInstance.get(
                API_ENDPOINTS.EVENTS.SEARCH + `?keyword=${keyword}&city=${city}&page=${page}&size=${size}&apikey=${API_URLS.API_KEY}`
            );
        
            return response.data;
        } catch (error) {
            console.error('🎫 EventsServices - Error:', error);
            throw error;
        }
    },
    async getEventDetails(eventId: string): Promise<any> {
        try {
            const response = await createAxiosInstance.get(
                API_ENDPOINTS.EVENTS.DETAILS(eventId) + `?apikey=${API_URLS.API_KEY}`
            );
    
            return response.data;
        } catch (error) {
            console.error('🎫 EventsServices - Error getting event details:', error);
            throw error;
        }
    }
}
