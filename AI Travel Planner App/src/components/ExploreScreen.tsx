import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Star, MapPin, Heart, ArrowLeft, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ExploreScreenProps {
  onNavigate: (screen: string) => void;
  onBack: () => void;
}

export const ExploreScreen: React.FC<ExploreScreenProps> = ({ onNavigate, onBack }) => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [likedDestinations, setLikedDestinations] = useState<number[]>([]);

  const destinations = [
    {
      id: 1,
      name: "Maldives",
      country: "Indian Ocean",
      image: "https://images.unsplash.com/photo-1702743599501-a821d0b38b66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwcGFyYWRpc2V8ZW58MXx8fHwxNzU3NzQxNjE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price: "$2,499",
      rating: 4.9,
      category: "beach",
      aiRecommendation: "Perfect for luxury honeymoons",
      badge: "Best for Couples"
    },
    {
      id: 2,
      name: "Swiss Alps",
      country: "Switzerland",
      image: "https://images.unsplash.com/photo-1631684181713-e697596d2165?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZSUyMGFkdmVudHVyZXxlbnwxfHx8fDE3NTc3Nzc1ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price: "$1,899",
      rating: 4.8,
      category: "adventure",
      aiRecommendation: "Ideal for adventure seekers",
      badge: "Adventure Pro"
    },
    {
      id: 3,
      name: "Tokyo",
      country: "Japan",
      image: "https://images.unsplash.com/photo-1740313503651-2dc67b10fe5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b2t5byUyMGNpdHklMjBza3lsaW5lJTIwbmlnaHR8ZW58MXx8fHwxNzU3Nzk3ODU2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price: "$1,599",
      rating: 4.7,
      category: "city",
      aiRecommendation: "Best cultural experience",
      badge: "Culture Lover"
    },
    {
      id: 4,
      name: "Paris",
      country: "France",
      image: "https://images.unsplash.com/photo-1431274172761-fca41d930114?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxwYXJpcyUyMGVpZmZlbCUyMHRvd2VyfGVufDF8fHx8MTc1NzcxMjQ1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price: "$1,299",
      rating: 4.6,
      category: "city",
      aiRecommendation: "Perfect for first-time visitors",
      badge: "Classic Choice"
    },
    {
      id: 5,
      name: "New York",
      country: "USA",
      image: "https://images.unsplash.com/photo-1698066574628-3d1a68c2f204?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxuZXclMjB5b3JrJTIwbWFuaGF0dGFufGVufDF8fHx8MTc1Nzc2MjIyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price: "$999",
      rating: 4.5,
      category: "city",
      aiRecommendation: "Great for business travelers",
      badge: "Budget Friendly"
    },
    {
      id: 6,
      name: "Dubai",
      country: "UAE",
      image: "https://images.unsplash.com/photo-1601624311242-d7de9926253f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxkdWJhaSUyMG1vZGVybiUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NTc3OTc4NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price: "$1,799",
      rating: 4.8,
      category: "luxury",
      aiRecommendation: "Ultimate luxury experience",
      badge: "Luxury Travel"
    },
    // New destinations with expanded categories and price ranges
    {
      id: 7,
      name: "Bali",
      country: "Indonesia",
      image: "https://images.unsplash.com/photo-1731080647266-85cf1bc27162?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWxpJTIwdHJvcGljYWwlMjByZXNvcnQlMjBsdXh1cnl8ZW58MXx8fHwxNzU3Nzk4NDc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price: "$899",
      rating: 4.7,
      category: "beach",
      aiRecommendation: "Great value tropical paradise",
      badge: "Value Paradise"
    },
    {
      id: 8,
      name: "Reykjavik",
      country: "Iceland",
      image: "https://images.unsplash.com/photo-1681834418277-b01c30279693?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2VsYW5kJTIwbm9ydGhlcm4lMjBsaWdodHMlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzU3NzUwNjQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price: "$1,399",
      rating: 4.8,
      category: "adventure",
      aiRecommendation: "Northern lights and glacier adventures",
      badge: "Natural Wonder"
    },
    {
      id: 9,
      name: "London",
      country: "United Kingdom",
      image: "https://images.unsplash.com/photo-1709427672392-e7d7865df5f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb25kb24lMjBjaXR5JTIwc2t5bGluZSUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NTc3OTg0ODN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price: "$1,199",
      rating: 4.6,
      category: "city",
      aiRecommendation: "Rich history meets modern vibes",
      badge: "Historic Charm"
    },
    {
      id: 10,
      name: "Bangkok",
      country: "Thailand",
      image: "https://images.unsplash.com/photo-1691576259634-28d34508cb60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW5na29rJTIwc3RyZWV0JTIwZm9vZCUyMG1hcmtldHxlbnwxfHx8fDE3NTc3OTg0ODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price: "$699",
      rating: 4.5,
      category: "budget",
      aiRecommendation: "Amazing street food and temples",
      badge: "Backpacker Haven"
    },
    {
      id: 11,
      name: "Rome",
      country: "Italy",
      image: "https://images.unsplash.com/photo-1706884027668-4b2a1a9701ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21lJTIwYW5jaWVudCUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NTc3OTg0OTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price: "$1,199",
      rating: 4.7,
      category: "culture",
      aiRecommendation: "Ancient history and amazing cuisine",
      badge: "History Buff"
    },
    {
      id: 12,
      name: "Sydney",
      country: "Australia",
      image: "https://images.unsplash.com/photo-1674043581356-af41daf2ecee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzeWRuZXklMjBoYXJib3IlMjBvcGVyYSUyMGhvdXNlfGVufDF8fHx8MTc1Nzc2MDA0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price: "$1,599",
      rating: 4.8,
      category: "city",
      aiRecommendation: "Harbor views and beach lifestyle",
      badge: "Coastal City"
    },
    {
      id: 13,
      name: "Cape Town",
      country: "South Africa",
      image: "https://images.unsplash.com/photo-1673999298296-13ccd506f5d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXBlJTIwdG93biUyMG1vdW50YWlucyUyMHNvdXRoJTIwYWZyaWNhfGVufDF8fHx8MTc1Nzc5ODQ5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price: "$1,099",
      rating: 4.6,
      category: "adventure",
      aiRecommendation: "Wildlife safaris and wine tours",
      badge: "Safari Adventure"
    },
    {
      id: 14,
      name: "Santorini",
      country: "Greece",
      image: "https://images.unsplash.com/photo-1743427512831-20ef03693e0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW50b3JpbmklMjBncmVlY2UlMjB3aGl0ZSUyMGJ1aWxkaW5nc3xlbnwxfHx8fDE3NTc3NTA2NDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price: "$1,399",
      rating: 4.9,
      category: "beach",
      aiRecommendation: "Stunning sunsets and volcanic views",
      badge: "Romantic Escape"
    },
    {
      id: 15,
      name: "Rio de Janeiro",
      country: "Brazil",
      image: "https://images.unsplash.com/photo-1678044865436-29d7fcca4ffe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaW8lMjBkZSUyMGphbmVpcm8lMjBicmF6aWwlMjBiZWFjaHxlbnwxfHx8fDE3NTc3OTg1MDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price: "$999",
      rating: 4.5,
      category: "beach",
      aiRecommendation: "Carnival vibes and beach culture",
      badge: "Beach Party"
    },
    {
      id: 16,
      name: "Marrakech",
      country: "Morocco",
      image: "https://images.unsplash.com/photo-1753881225249-16f5f33b72a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJyYWtlY2glMjBtb3JvY2NvJTIwbWFya2V0fGVufDF8fHx8MTc1Nzc5ODUxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price: "$799",
      rating: 4.4,
      category: "culture",
      aiRecommendation: "Exotic markets and desert adventures",
      badge: "Cultural Immersion"
    }
  ];

  const filters = [
    { id: 'all', label: 'All', color: 'from-blue-500 to-purple-600' },
    { id: 'beach', label: 'Beach', color: 'from-cyan-500 to-blue-600' },
    { id: 'city', label: 'City', color: 'from-purple-500 to-pink-600' },
    { id: 'adventure', label: 'Adventure', color: 'from-green-500 to-teal-600' },
    { id: 'luxury', label: 'Luxury', color: 'from-yellow-500 to-orange-600' },
    { id: 'culture', label: 'Culture', color: 'from-red-500 to-pink-600' },
    { id: 'budget', label: 'Budget', color: 'from-emerald-500 to-green-600' }
  ];

  const filteredDestinations = selectedFilter === 'all' 
    ? destinations 
    : destinations.filter(dest => dest.category === selectedFilter);

  const toggleLike = (id: number) => {
    setLikedDestinations(prev => 
      prev.includes(id) 
        ? prev.filter(destId => destId !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <motion.div
        className="p-6 pt-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center justify-between mb-6">
          <motion.button
            onClick={onBack}
            className="w-10 h-10 rounded-xl glass-strong flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </motion.button>
          
          <h1 className="text-xl font-bold text-white">Explore Destinations</h1>
          
          <motion.button
            className="w-10 h-10 rounded-xl glass-strong flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Filter className="w-5 h-5 text-white" />
          </motion.button>
        </div>

        {/* Search Bar */}
        <motion.div
          className="glass-strong rounded-2xl p-4 glow-blue mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="flex items-center space-x-3">
            <Search className="w-5 h-5 text-blue-400" />
            <input
              type="text"
              placeholder="Search destinations..."
              className="flex-1 bg-transparent text-white placeholder-white/50 outline-none"
            />
          </div>
        </motion.div>

        {/* Filter Tags */}
        <motion.div
          className="flex space-x-3 overflow-x-auto pb-2 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {filters.map((filter, index) => (
            <motion.button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl transition-all ${
                selectedFilter === filter.id
                  ? `bg-gradient-to-r ${filter.color} glow-blue`
                  : 'glass hover:glass-strong'
              }`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-white text-sm font-medium">{filter.label}</span>
            </motion.button>
          ))}
        </motion.div>
      </motion.div>

      {/* Destinations Grid */}
      <div className="px-6 pb-20">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          {filteredDestinations.map((destination, index) => (
            <motion.div
              key={destination.id}
              className="glass-strong rounded-2xl overflow-hidden glow-purple hover:scale-105 transition-transform duration-300"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                delay: 0.6 + index * 0.1, 
                duration: 0.6,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ y: -5 }}
              onClick={() => onNavigate('itinerary')}
            >
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                
                {/* Like button */}
                <motion.button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleLike(destination.id);
                  }}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full glass-strong flex items-center justify-center"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Heart 
                    className={`w-4 h-4 ${
                      likedDestinations.includes(destination.id)
                        ? 'text-pink-500 fill-current'
                        : 'text-white'
                    }`}
                  />
                </motion.button>

                {/* Rating */}
                <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg px-2 py-1">
                  <div className="flex items-center space-x-1">
                    <Star className="w-3 h-3 text-yellow-400 fill-current" />
                    <span className="text-white text-xs">{destination.rating}</span>
                  </div>
                </div>

                {/* AI Badge */}
                <div className="absolute bottom-4 left-4 bg-gradient-to-r from-blue-500/80 to-purple-600/80 backdrop-blur-sm rounded-lg px-3 py-1">
                  <div className="flex items-center space-x-1">
                    <Sparkles className="w-3 h-3 text-white" />
                    <span className="text-white text-xs font-medium">{destination.badge}</span>
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-white font-bold">{destination.name}</h3>
                    <div className="flex items-center space-x-1 text-white/60 text-sm">
                      <MapPin className="w-3 h-3" />
                      <span>{destination.country}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white/60 text-xs">from</p>
                    <p className="text-white font-bold">{destination.price}</p>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-lg p-2 mt-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold">AI</span>
                    </div>
                    <p className="text-white/80 text-xs">{destination.aiRecommendation}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Load More Button */}
        <motion.div
          className="flex justify-center mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <motion.button
            className="px-8 py-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl glass-strong"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-white font-medium">Load More Destinations</span>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};