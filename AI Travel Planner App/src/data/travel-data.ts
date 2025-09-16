// Comprehensive travel data for GlobeMate AI

export interface Hotel {
  id: string;
  name: string;
  location: string;
  rating: number;
  pricePerNight: number;
  priceRange: 'budget' | 'mid-range' | 'luxury';
  amenities: string[];
  description: string;
  image?: string;
}

export interface Restaurant {
  id: string;
  name: string;
  location: string;
  cuisine: string;
  rating: number;
  averagePrice: number;
  priceRange: 'budget' | 'mid-range' | 'fine-dining';
  description: string;
  specialties: string[];
}

export interface Activity {
  id: string;
  name: string;
  location: string;
  duration: string;
  price: number;
  priceRange: 'budget' | 'mid-range' | 'premium';
  type: 'cultural' | 'adventure' | 'relaxation' | 'nightlife' | 'shopping' | 'nature';
  description: string;
  rating: number;
}

// TOKYO DATA
export const tokyoHotels: Hotel[] = [
  {
    id: 'tokyo-hotel-1',
    name: 'Sakura Hostel',
    location: 'Shibuya',
    rating: 4.2,
    pricePerNight: 35,
    priceRange: 'budget',
    amenities: ['Free WiFi', 'Shared Kitchen', 'Lockers', 'Common Room'],
    description: 'Clean, modern hostel perfect for backpackers and budget travelers'
  },
  {
    id: 'tokyo-hotel-2',
    name: 'Hotel Metropolitan Tokyo',
    location: 'Shinjuku',
    rating: 4.5,
    pricePerNight: 180,
    priceRange: 'mid-range',
    amenities: ['Free WiFi', 'Fitness Center', 'Restaurant', 'Concierge'],
    description: 'Contemporary hotel with excellent access to train stations'
  },
  {
    id: 'tokyo-hotel-3',
    name: 'The Ritz-Carlton Tokyo',
    location: 'Roppongi',
    rating: 4.9,
    pricePerNight: 650,
    priceRange: 'luxury',
    amenities: ['Spa', 'Multiple Restaurants', 'Club Lounge', 'City Views', 'Butler Service'],
    description: 'Ultra-luxury hotel with stunning city views and world-class service'
  },
  {
    id: 'tokyo-hotel-4',
    name: 'Capsule Hotel Anshin Oyado',
    location: 'Shibuya',
    rating: 4.0,
    pricePerNight: 45,
    priceRange: 'budget',
    amenities: ['Free WiFi', 'Shared Bath', 'Vending Machines', 'Laundry'],
    description: 'Authentic Japanese capsule hotel experience'
  },
  {
    id: 'tokyo-hotel-5',
    name: 'Park Hyatt Tokyo',
    location: 'Shinjuku',
    rating: 4.8,
    pricePerNight: 580,
    priceRange: 'luxury',
    amenities: ['Spa', 'Pool', 'Multiple Restaurants', 'City Views', 'Library'],
    description: 'Iconic luxury hotel featured in Lost in Translation'
  }
];

export const tokyoRestaurants: Restaurant[] = [
  {
    id: 'tokyo-rest-1',
    name: 'Ichiran Ramen',
    location: 'Shibuya',
    cuisine: 'Japanese',
    rating: 4.3,
    averagePrice: 12,
    priceRange: 'budget',
    description: 'Famous tonkotsu ramen chain with individual booths',
    specialties: ['Tonkotsu Ramen', 'Gyoza', 'Chashu']
  },
  {
    id: 'tokyo-rest-2',
    name: 'Sukiyabashi Jiro',
    location: 'Ginza',
    cuisine: 'Japanese',
    rating: 4.9,
    averagePrice: 300,
    priceRange: 'fine-dining',
    description: 'World-renowned sushi restaurant by master Jiro Ono',
    specialties: ['Omakase Sushi', 'Seasonal Fish', 'Traditional Techniques']
  },
  {
    id: 'tokyo-rest-3',
    name: 'Kozasa',
    location: 'Asakusa',
    cuisine: 'Japanese',
    rating: 4.5,
    averagePrice: 45,
    priceRange: 'mid-range',
    description: 'Traditional tempura restaurant serving crispy perfection',
    specialties: ['Tempura Set', 'Seasonal Vegetables', 'Fresh Prawns']
  },
  {
    id: 'tokyo-rest-4',
    name: 'Tsuta',
    location: 'Sugamo',
    cuisine: 'Japanese',
    rating: 4.6,
    averagePrice: 25,
    priceRange: 'mid-range',
    description: 'Michelin-starred ramen shop with truffle-infused broths',
    specialties: ['Truffle Ramen', 'Shoyu Ramen', 'Char Siu']
  },
  {
    id: 'tokyo-rest-5',
    name: 'Nabezo',
    location: 'Shibuya',
    cuisine: 'Japanese',
    rating: 4.1,
    averagePrice: 20,
    priceRange: 'budget',
    description: 'All-you-can-eat shabu-shabu and yakiniku',
    specialties: ['Shabu-shabu', 'Yakiniku', 'All-you-can-eat']
  }
];

export const tokyoActivities: Activity[] = [
  {
    id: 'tokyo-act-1',
    name: 'Senso-ji Temple Visit',
    location: 'Asakusa',
    duration: '2 hours',
    price: 0,
    priceRange: 'budget',
    type: 'cultural',
    description: 'Explore Tokyo\'s oldest temple and traditional market street',
    rating: 4.7
  },
  {
    id: 'tokyo-act-2',
    name: 'Tokyo Skytree Observation',
    location: 'Sumida',
    duration: '3 hours',
    price: 35,
    priceRange: 'mid-range',
    type: 'cultural',
    description: 'Panoramic city views from Japan\'s tallest tower',
    rating: 4.5
  },
  {
    id: 'tokyo-act-3',
    name: 'Private Sushi Making Class',
    location: 'Ginza',
    duration: '4 hours',
    price: 150,
    priceRange: 'premium',
    type: 'cultural',
    description: 'Learn authentic sushi making from a master chef',
    rating: 4.8
  },
  {
    id: 'tokyo-act-4',
    name: 'Shibuya Crossing Experience',
    location: 'Shibuya',
    duration: '1 hour',
    price: 0,
    priceRange: 'budget',
    type: 'cultural',
    description: 'Experience the world\'s busiest pedestrian crossing',
    rating: 4.4
  },
  {
    id: 'tokyo-act-5',
    name: 'Tokyo Bay Helicopter Tour',
    location: 'Odaiba',
    duration: '30 minutes',
    price: 280,
    priceRange: 'premium',
    type: 'adventure',
    description: 'Aerial views of Tokyo skyline and Mount Fuji',
    rating: 4.9
  }
];

// PARIS DATA
export const parisHotels: Hotel[] = [
  {
    id: 'paris-hotel-1',
    name: 'MIJE Hostel',
    location: 'Le Marais',
    rating: 4.0,
    pricePerNight: 40,
    priceRange: 'budget',
    amenities: ['Free WiFi', 'Shared Kitchen', 'Historic Building', 'Courtyard'],
    description: 'Charming hostel in historic mansion in trendy Le Marais'
  },
  {
    id: 'paris-hotel-2',
    name: 'Hotel des Grands Boulevards',
    location: '2nd Arrondissement',
    rating: 4.6,
    pricePerNight: 220,
    priceRange: 'mid-range',
    amenities: ['Restaurant', 'Bar', 'Concierge', 'Historic Charm'],
    description: 'Boutique hotel with Belle Époque architecture and modern comfort'
  },
  {
    id: 'paris-hotel-3',
    name: 'Four Seasons George V',
    location: 'Champs-Élysées',
    rating: 4.9,
    pricePerNight: 850,
    priceRange: 'luxury',
    amenities: ['Michelin-starred restaurants', 'Spa', 'Flower arrangements', 'Butler service'],
    description: 'Legendary palace hotel steps from the Champs-Élysées'
  }
];

export const parisRestaurants: Restaurant[] = [
  {
    id: 'paris-rest-1',
    name: 'L\'As du Fallafel',
    location: 'Le Marais',
    cuisine: 'Middle Eastern',
    rating: 4.3,
    averagePrice: 8,
    priceRange: 'budget',
    description: 'Famous falafel spot in the Jewish quarter',
    specialties: ['Falafel Sandwich', 'Hummus', 'Shawarma']
  },
  {
    id: 'paris-rest-2',
    name: 'L\'Ambroisie',
    location: 'Île Saint-Louis',
    cuisine: 'French',
    rating: 4.9,
    averagePrice: 400,
    priceRange: 'fine-dining',
    description: '3-Michelin-starred temple of French haute cuisine',
    specialties: ['Foie Gras', 'Lobster with Caviar', 'Tasting Menu']
  },
  {
    id: 'paris-rest-3',
    name: 'Breizh Café',
    location: 'Le Marais',
    cuisine: 'French',
    rating: 4.5,
    averagePrice: 35,
    priceRange: 'mid-range',
    description: 'Modern take on traditional Breton crêpes',
    specialties: ['Buckwheat Crêpes', 'Organic Ingredients', 'Japanese Influence']
  }
];

// BANGKOK DATA
export const bangkokHotels: Hotel[] = [
  {
    id: 'bangkok-hotel-1',
    name: 'Lub d Bangkok Silom',
    location: 'Silom',
    rating: 4.3,
    pricePerNight: 25,
    priceRange: 'budget',
    amenities: ['Free WiFi', 'Rooftop Pool', 'Shared Kitchen', 'Social Areas'],
    description: 'Modern hostel with great rooftop pool and social atmosphere'
  },
  {
    id: 'bangkok-hotel-2',
    name: 'Siam@Siam Design Hotel',
    location: 'Siam',
    rating: 4.4,
    pricePerNight: 85,
    priceRange: 'mid-range',
    amenities: ['Pool', 'Spa', 'Multiple Restaurants', 'BTS Access'],
    description: 'Stylish design hotel with excellent location near shopping'
  },
  {
    id: 'bangkok-hotel-3',
    name: 'The Oriental Bangkok',
    location: 'Chao Phraya River',
    rating: 4.8,
    pricePerNight: 450,
    priceRange: 'luxury',
    amenities: ['River Views', 'Spa', 'Multiple Restaurants', 'Historic Charm'],
    description: 'Historic luxury hotel on the Chao Phraya River'
  }
];

export const bangkokRestaurants: Restaurant[] = [
  {
    id: 'bangkok-rest-1',
    name: 'Chatuchak Market Food Stalls',
    location: 'Chatuchak',
    cuisine: 'Thai',
    rating: 4.2,
    averagePrice: 3,
    priceRange: 'budget',
    description: 'Authentic street food in weekend market',
    specialties: ['Pad Thai', 'Som Tam', 'Mango Sticky Rice']
  },
  {
    id: 'bangkok-rest-2',
    name: 'Gaggan Anand',
    location: 'Ploenchit',
    cuisine: 'Progressive Indian',
    rating: 4.9,
    averagePrice: 200,
    priceRange: 'fine-dining',
    description: 'Innovative molecular Indian cuisine by celebrity chef',
    specialties: ['25-course tasting menu', 'Molecular gastronomy', 'Playful presentation']
  },
  {
    id: 'bangkok-rest-3',
    name: 'Jay Fai',
    location: 'Old Town',
    cuisine: 'Thai',
    rating: 4.6,
    averagePrice: 25,
    priceRange: 'mid-range',
    description: 'Michelin-starred street food by the "Queen of Thai Street Food"',
    specialties: ['Crab Omelet', 'Drunken Noodles', 'Tom Yum']
  }
];

// DUBAI DATA
export const dubaiHotels: Hotel[] = [
  {
    id: 'dubai-hotel-1',
    name: 'Citymax Hotel Bur Dubai',
    location: 'Bur Dubai',
    rating: 4.2,
    pricePerNight: 65,
    priceRange: 'budget',
    amenities: ['Free WiFi', 'Pool', 'Gym', 'Metro Access'],
    description: 'Modern budget hotel with good amenities and location'
  },
  {
    id: 'dubai-hotel-2',
    name: 'Rove Dubai Marina',
    location: 'Dubai Marina',
    rating: 4.5,
    pricePerNight: 150,
    priceRange: 'mid-range',
    amenities: ['Marina Views', 'Pool', 'Gym', 'Multiple F&B outlets'],
    description: 'Contemporary hotel in vibrant Marina district'
  },
  {
    id: 'dubai-hotel-3',
    name: 'Burj Al Arab',
    location: 'Jumeirah Beach',
    rating: 4.9,
    pricePerNight: 1200,
    priceRange: 'luxury',
    amenities: ['Private Beach', 'Multiple Fine Dining', 'Butler Service', 'Helicopter Transfers'],
    description: 'Iconic 7-star luxury hotel on private island'
  }
];

// BALI DATA
export const baliHotels: Hotel[] = [
  {
    id: 'bali-hotel-1',
    name: 'Zostel Canggu',
    location: 'Canggu',
    rating: 4.1,
    pricePerNight: 20,
    priceRange: 'budget',
    amenities: ['Free WiFi', 'Pool', 'Surfboard Storage', 'Social Areas'],
    description: 'Backpacker-friendly hostel near surf beaches'
  },
  {
    id: 'bali-hotel-2',
    name: 'The Kayon Jungle Resort',
    location: 'Ubud',
    rating: 4.7,
    pricePerNight: 180,
    priceRange: 'mid-range',
    amenities: ['Infinity Pool', 'Spa', 'Yoga', 'Rainforest Views'],
    description: 'Luxury jungle resort with sustainable practices'
  },
  {
    id: 'bali-hotel-3',
    name: 'Four Seasons Jimbaran Bay',
    location: 'Jimbaran',
    rating: 4.8,
    pricePerNight: 650,
    priceRange: 'luxury',
    amenities: ['Private Beach', 'Multiple Pools', 'Spa', 'Fine Dining'],
    description: 'Ultra-luxury beachfront resort with traditional architecture'
  }
];

// LONDON DATA
export const londonHotels: Hotel[] = [
  {
    id: 'london-hotel-1',
    name: 'YHA London Central',
    location: 'Bloomsbury',
    rating: 4.0,
    pricePerNight: 35,
    priceRange: 'budget',
    amenities: ['Free WiFi', 'Shared Kitchen', 'Common Areas', 'Central Location'],
    description: 'Clean hostel in heart of London near British Museum'
  },
  {
    id: 'london-hotel-2',
    name: 'The Z Hotel Piccadilly',
    location: 'West End',
    rating: 4.4,
    pricePerNight: 160,
    priceRange: 'mid-range',
    amenities: ['Modern Design', 'Rooftop Bar', 'Theatre District', 'Compact Luxury'],
    description: 'Stylish compact hotel in vibrant West End'
  },
  {
    id: 'london-hotel-3',
    name: 'Claridge\'s',
    location: 'Mayfair',
    rating: 4.9,
    pricePerNight: 750,
    priceRange: 'luxury',
    amenities: ['Art Deco Design', 'Multiple Restaurants', 'Spa', 'Royal Heritage'],
    description: 'Legendary luxury hotel with timeless British elegance'
  }
];

// Helper functions to get data by destination
export const getHotelsByDestination = (destination: string): Hotel[] => {
  switch (destination.toLowerCase()) {
    case 'tokyo': return tokyoHotels;
    case 'paris': return parisHotels;
    case 'bangkok': return bangkokHotels;
    case 'dubai': return dubaiHotels;
    case 'bali': return baliHotels;
    case 'london': return londonHotels;
    default: return [];
  }
};

export const getRestaurantsByDestination = (destination: string): Restaurant[] => {
  switch (destination.toLowerCase()) {
    case 'tokyo': return tokyoRestaurants;
    case 'paris': return parisRestaurants;
    case 'bangkok': return bangkokRestaurants;
    default: return [];
  }
};

export const getActivitiesByDestination = (destination: string): Activity[] => {
  switch (destination.toLowerCase()) {
    case 'tokyo': return tokyoActivities;
    default: return [];
  }
};

// Filter functions
export const filterByPriceRange = <T extends { priceRange: string }>(items: T[], priceRange: string): T[] => {
  return items.filter(item => item.priceRange === priceRange);
};

export const sortByPrice = <T extends { pricePerNight?: number; averagePrice?: number; price?: number }>(items: T[], ascending: boolean = true): T[] => {
  return [...items].sort((a, b) => {
    const priceA = a.pricePerNight || a.averagePrice || a.price || 0;
    const priceB = b.pricePerNight || b.averagePrice || b.price || 0;
    return ascending ? priceA - priceB : priceB - priceA;
  });
};

export const sortByRating = <T extends { rating: number }>(items: T[], descending: boolean = true): T[] => {
  return [...items].sort((a, b) => descending ? b.rating - a.rating : a.rating - b.rating);
};