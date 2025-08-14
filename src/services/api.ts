import { EventItem, SearchParams } from '../types';

// Test data for events
const MOCK_EVENTS: EventItem[] = [
  {
    id: '1',
    name: 'Rock Concert 2024',
    description: 'An amazing rock concert featuring top artists from around the world. Experience the best live music performance with incredible sound and lighting effects.',
    date: '2024-03-15',
    time: '20:00',
    venue: {
      name: 'Madison Square Garden',
      address: '4 Pennsylvania Plaza',
      city: 'New York',
      country: 'USA',
    },
    image: 'https://via.placeholder.com/300x200/FF6B6B/FFFFFF?text=Rock+Concert',
    price: {
      min: 50,
      max: 200,
      currency: 'USD',
    },
    category: 'Music',
    isFavorite: false,
  },
  {
    id: '2',
    name: 'Basketball Championship Finals',
    description: 'The ultimate basketball showdown between the top teams. Don\'t miss this thrilling championship game with amazing plays and intense competition.',
    date: '2024-03-20',
    time: '19:30',
    venue: {
      name: 'Staples Center',
      address: '1111 S Figueroa St',
      city: 'Los Angeles',
      country: 'USA',
    },
    image: 'https://via.placeholder.com/300x200/4ECDC4/FFFFFF?text=Basketball',
    price: {
      min: 30,
      max: 150,
      currency: 'USD',
    },
    category: 'Sports',
    isFavorite: false,
  },
  {
    id: '3',
    name: 'Comedy Night Special',
    description: 'A hilarious evening of stand-up comedy featuring the best comedians. Get ready to laugh your heart out with side-splitting jokes and performances.',
    date: '2024-03-25',
    time: '21:00',
    venue: {
      name: 'Comedy Club Downtown',
      address: '123 Main St',
      city: 'Chicago',
      country: 'USA',
    },
    image: 'https://via.placeholder.com/300x200/45B7D1/FFFFFF?text=Comedy',
    price: {
      min: 25,
      max: 75,
      currency: 'USD',
    },
    category: 'Comedy',
    isFavorite: false,
  },
  {
    id: '4',
    name: 'Jazz Festival 2024',
    description: 'Annual jazz music festival featuring world-renowned jazz artists. Experience the smooth sounds of jazz in a beautiful outdoor setting.',
    date: '2024-04-01',
    time: '18:00',
    venue: {
      name: 'Central Park',
      address: 'Central Park West',
      city: 'New York',
      country: 'USA',
    },
    image: 'https://via.placeholder.com/300x200/96CEB4/FFFFFF?text=Jazz+Festival',
    price: {
      min: 40,
      max: 120,
      currency: 'USD',
    },
    category: 'Music',
    isFavorite: false,
  },
  {
    id: '5',
    name: 'Tech Conference 2024',
    description: 'Latest technology trends and innovations from industry leaders. Network with tech professionals and discover cutting-edge solutions.',
    date: '2024-04-05',
    time: '09:00',
    venue: {
      name: 'San Francisco Convention Center',
      address: '456 Tech Ave',
      city: 'San Francisco',
      country: 'USA',
    },
    image: 'https://via.placeholder.com/300x200/FFEAA7/000000?text=Tech+Conference',
    price: {
      min: 100,
      max: 500,
      currency: 'USD',
    },
    category: 'Business',
    isFavorite: false,
  },
  {
    id: '6',
    name: 'Theater Performance: Romeo & Juliet',
    description: 'Shakespeare\'s classic love story performed by a world-class theater company. Experience the timeless tale of love and tragedy.',
    date: '2024-04-10',
    time: '19:00',
    venue: {
      name: 'Broadway Theater',
      address: '789 Theater District',
      city: 'New York',
      country: 'USA',
    },
    image: 'https://via.placeholder.com/300x200/DDA0DD/FFFFFF?text=Theater',
    price: {
      min: 60,
      max: 180,
      currency: 'USD',
    },
    category: 'Theater',
    isFavorite: false,
  },
  {
    id: '7',
    name: 'Family Fun Day',
    description: 'A day full of fun activities for the whole family. Games, rides, food, and entertainment for kids and adults alike.',
    date: '2024-04-15',
    time: '10:00',
    venue: {
      name: 'City Park',
      address: '321 Park Avenue',
      city: 'Chicago',
      country: 'USA',
    },
    image: 'https://via.placeholder.com/300x200/FFB6C1/000000?text=Family+Fun',
    price: {
      min: 15,
      max: 45,
      currency: 'USD',
    },
    category: 'Family',
    isFavorite: false,
  },
  {
    id: '8',
    name: 'Food & Wine Festival',
    description: 'Celebrate the finest cuisine and wines from around the world. Taste delicious dishes and discover new flavors.',
    date: '2024-04-20',
    time: '17:00',
    venue: {
      name: 'Downtown Plaza',
      address: '555 Food Street',
      city: 'Los Angeles',
      country: 'USA',
    },
    image: 'https://via.placeholder.com/300x200/F0E68C/000000?text=Food+Wine',
    price: {
      min: 80,
      max: 200,
      currency: 'USD',
    },
    category: 'Food',
    isFavorite: false,
  },
  {
    id: '9',
    name: 'Art Exhibition: Modern Masters',
    description: 'Explore contemporary art from renowned artists. A curated collection of modern masterpieces and innovative installations.',
    date: '2024-04-25',
    time: '11:00',
    venue: {
      name: 'Modern Art Museum',
      address: '888 Art Boulevard',
      city: 'San Francisco',
      country: 'USA',
    },
    image: 'https://via.placeholder.com/300x200/98D8C8/FFFFFF?text=Art+Exhibition',
    price: {
      min: 20,
      max: 60,
      currency: 'USD',
    },
    category: 'Art',
    isFavorite: false,
  },
  {
    id: '10',
    name: 'Fitness & Wellness Expo',
    description: 'Discover the latest in fitness trends, wellness products, and healthy living. Workshops, demonstrations, and expert advice.',
    date: '2024-04-30',
    time: '08:00',
    venue: {
      name: 'Convention Center',
      address: '999 Health Way',
      city: 'Chicago',
      country: 'USA',
    },
    image: 'https://via.placeholder.com/300x200/87CEEB/000000?text=Fitness+Expo',
    price: {
      min: 25,
      max: 80,
      currency: 'USD',
    },
    category: 'Health',
    isFavorite: false,
  },
];

class ApiService {
  async searchEvents(params: SearchParams): Promise<EventItem[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    let filteredEvents = [...MOCK_EVENTS];

    // Filter by keyword (search in name, description, and city)
    if (params.keyword) {
      const searchTerm = params.keyword.toLowerCase();
      filteredEvents = filteredEvents.filter(event =>
        event.name.toLowerCase().includes(searchTerm) ||
        event.description?.toLowerCase().includes(searchTerm) ||
        event.venue.city.toLowerCase().includes(searchTerm) ||
        event.venue.name.toLowerCase().includes(searchTerm) ||
        event.category.toLowerCase().includes(searchTerm)
      );
    }

    // Filter by city
    if (params.city && params.city !== params.keyword) {
      filteredEvents = filteredEvents.filter(event =>
        event.venue.city.toLowerCase().includes(params.city!.toLowerCase())
      );
    }

    // Filter by category
    if (params.category) {
      filteredEvents = filteredEvents.filter(event =>
        event.category.toLowerCase() === params.category?.toLowerCase()
      );
    }

    return filteredEvents;
  }

  async getEventDetails(eventId: string): Promise<EventItem | null> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return MOCK_EVENTS.find(event => event.id === eventId) || null;
  }

  async getEventsByCategory(category: string, city?: string): Promise<EventItem[]> {
    return this.searchEvents({
      keyword: '',
      city: city || '',
      category,
    });
  }

  // Get all events for initial load
  async getAllEvents(): Promise<EventItem[]> {
    await new Promise(resolve => setTimeout(resolve, 600));
    return MOCK_EVENTS;
  }
}

export default new ApiService(); 