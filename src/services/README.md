# API Services Documentation

This directory contains the API configuration and services for the City Pulse app.

## 📁 Files

- `axiosConfig.ts` - Centralized axios configuration with interceptors
- `api.ts` - Event-related API services
- `storage.ts` - Local storage services

## 🚀 Axios Configuration (`axiosConfig.ts`)

### Features

- **Centralized Configuration**: Single place to manage all API settings
- **Request Interceptors**: Automatically adds API key and timestamps
- **Response Interceptors**: Handles errors and logging
- **Type Safety**: Full TypeScript support
- **Development Logging**: Detailed logs in development mode

### Usage

```typescript
import { apiClient, handleApiError } from '../services/axiosConfig';

// GET request
const response = await apiClient.get('/events');

// POST request
const response = await apiClient.post('/events', eventData);

// With error handling
try {
  const response = await apiClient.get('/events');
  return response.data;
} catch (error) {
  const apiError = handleApiError(error);
  console.error(apiError.message);
}
```

### Configuration

The axios instance is configured with:

- **Base URL**: Ticketmaster Discovery API
- **Timeout**: 10 seconds
- **Headers**: JSON content type
- **API Key**: Automatically added to all requests
- **Cache Busting**: Timestamp parameter added

### Interceptors

#### Request Interceptor
- Adds API key to all requests
- Adds timestamp for cache busting
- Logs requests in development mode

#### Response Interceptor
- Logs responses in development mode
- Handles different HTTP error codes
- Provides detailed error information

## 🎯 API Service (`api.ts`)

### Methods

- `searchEvents(params)` - Search for events
- `getEventDetails(eventId)` - Get specific event details
- `getEventsByCategory(category, city)` - Get events by category

### Example Usage

```typescript
import apiService from '../services/api';

// Search events
const events = await apiService.searchEvents({
  keyword: 'concert',
  city: 'New York',
  category: 'Music'
});

// Get event details
const event = await apiService.getEventDetails('event-id');
```

## 💾 Storage Service (`storage.ts`)

### Methods

- `saveUserData(user)` - Save user profile
- `getUserData()` - Get user profile
- `addToFavorites(event)` - Add event to favorites
- `removeFromFavorites(eventId)` - Remove event from favorites
- `getFavoriteEvents()` - Get all favorite events
- `saveLanguage(language)` - Save language preference
- `getLanguage()` - Get language preference

### Example Usage

```typescript
import storageService from '../services/storage';

// Save user data
await storageService.saveUserData({
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
  language: 'en',
  favoriteEvents: []
});

// Get favorite events
const favorites = await storageService.getFavoriteEvents();
```

## 🔧 Error Handling

The axios configuration includes comprehensive error handling:

```typescript
import { handleApiError } from '../services/axiosConfig';

try {
  const response = await apiClient.get('/events');
  return response.data;
} catch (error) {
  const apiError = handleApiError(error);
  
  switch (apiError.code) {
    case 'NETWORK_ERROR':
      // Handle network errors
      break;
    case 'UNAUTHORIZED':
      // Handle authentication errors
      break;
    default:
      // Handle other errors
      break;
  }
}
```

## 📊 Development vs Production

### Development Mode
- Detailed request/response logging
- Error details in console
- Cache busting with timestamps

### Production Mode
- Minimal logging
- Optimized error handling
- Performance-focused configuration

## 🔐 Security

- API key is automatically added to requests
- No sensitive data in logs
- Error messages don't expose internal details

## 🚀 Best Practices

1. **Use the apiClient**: Instead of direct axios calls, use the configured `apiClient`
2. **Handle Errors**: Always wrap API calls in try-catch blocks
3. **Type Safety**: Use TypeScript interfaces for request/response data
4. **Loading States**: Implement loading states for better UX
5. **Caching**: Consider implementing response caching for better performance

## 📝 Example Implementation

```typescript
import React, { useState, useEffect } from 'react';
import { apiClient, handleApiError } from '../services/axiosConfig';
import { Event } from '../types';

const useEvents = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchEvents = async (params: SearchParams) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiClient.get('/events', { params });
      setEvents(response.data._embedded?.events || []);
    } catch (err) {
      const apiError = handleApiError(err);
      setError(apiError.message);
    } finally {
      setLoading(false);
    }
  };

  return { events, loading, error, searchEvents };
};
``` 