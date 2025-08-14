export interface EventItem {
  id: string;
  name: string;
  description?: string;
  date: string;
  time?: string;
  venue: {
    name: string;
    address: string;
    city: string;
    country: string;
    latitude?: number;
    longitude?: number;
  };
  image?: string;
  price?: {
    min: number;
    max: number;
    currency: string;
  };
  category: string;
  isFavorite: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  language: 'en' | 'ar';
  favoriteEvents: string[];
}

export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

export interface SearchParams {
  keyword?: string;
  city?: string;
  date?: string;
  category?: string;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface SearchResponse {
  events: EventItem[];
  pagination: PaginationInfo;
}

export interface NavigationProps {
  navigation: any;
  route: any;
}

export interface RootStackParamList {
  Splash: undefined;
  Login: undefined;
  Home: undefined;
  EventDetails: { event: EventItem };
  Profile: undefined;
  Auth: undefined;
  [key: string]: any;
}

export interface BottomTabParamList {
  Home: undefined;
  Favorites: undefined;
  Profile: undefined;
  [key: string]: any;
} 