import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Filter, Star, MapPin, Wifi, Car, Utensils, Dumbbell, Users } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { getHotelsByDestination, getRestaurantsByDestination, Hotel, Restaurant } from '../data/travel-data';

interface AccommodationScreenProps {
  onNavigate: (screen: string) => void;
  onBack: () => void;
  destination?: string;
}

export const AccommodationScreen: React.FC<AccommodationScreenProps> = ({ 
  onNavigate, 
  onBack, 
  destination = 'Tokyo' 
}) => {
  const [activeTab, setActiveTab] = useState<'hotels' | 'restaurants'>('hotels');
  const [priceFilter, setPriceFilter] = useState<'all' | 'budget' | 'mid-range' | 'luxury' | 'fine-dining'>('all');
  const [sortBy, setSortBy] = useState<'rating' | 'price'>('rating');

  const hotels = getHotelsByDestination(destination);
  const restaurants = getRestaurantsByDestination(destination);

  const filteredHotels = hotels
    .filter(hotel => priceFilter === 'all' || hotel.priceRange === priceFilter)
    .sort((a, b) => sortBy === 'rating' ? b.rating - a.rating : a.pricePerNight - b.pricePerNight);

  const filteredRestaurants = restaurants
    .filter(restaurant => priceFilter === 'all' || restaurant.priceRange === priceFilter)
    .sort((a, b) => sortBy === 'rating' ? b.rating - a.rating : a.averagePrice - b.averagePrice);

  const getAmenityIcon = (amenity: string) => {
    if (amenity.toLowerCase().includes('wifi')) return Wifi;
    if (amenity.toLowerCase().includes('car') || amenity.toLowerCase().includes('transfer')) return Car;
    if (amenity.toLowerCase().includes('restaurant') || amenity.toLowerCase().includes('dining')) return Utensils;
    if (amenity.toLowerCase().includes('gym') || amenity.toLowerCase().includes('fitness')) return Dumbbell;
    return Users;
  };

  const getPriceRangeColor = (priceRange: string) => {
    switch (priceRange) {
      case 'budget': return 'from-green-500 to-emerald-600';
      case 'mid-range': return 'from-blue-500 to-indigo-600';
      case 'luxury': case 'fine-dining': return 'from-yellow-500 to-orange-600';
      default: return 'from-purple-500 to-pink-600';
    }
  };

  const priceFilterOptions = activeTab === 'hotels' 
    ? [
        { id: 'all', label: 'All Prices' },
        { id: 'budget', label: 'Budget ($20-80)' },
        { id: 'mid-range', label: 'Mid-Range ($80-300)' },
        { id: 'luxury', label: 'Luxury ($300+)' }
      ]
    : [
        { id: 'all', label: 'All Prices' },
        { id: 'budget', label: 'Street Food ($2-15)' },
        { id: 'mid-range', label: 'Casual Dining ($15-60)' },
        { id: 'fine-dining', label: 'Fine Dining ($60+)' }
      ];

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
          
          <h1 className="text-xl font-bold text-white">{destination} Stay & Dine</h1>
          
          <motion.button
            className="w-10 h-10 rounded-xl glass-strong flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Filter className="w-5 h-5 text-white" />
          </motion.button>
        </div>

        {/* Tab Selector */}
        <motion.div
          className="flex bg-white/10 backdrop-blur-sm rounded-2xl p-1 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <motion.button
            onClick={() => setActiveTab('hotels')}
            className={`flex-1 py-3 px-4 rounded-xl transition-all ${
              activeTab === 'hotels'
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 glow-blue'
                : 'text-white/70 hover:text-white'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="font-medium">Hotels & Hostels</span>
          </motion.button>
          <motion.button
            onClick={() => setActiveTab('restaurants')}
            className={`flex-1 py-3 px-4 rounded-xl transition-all ${
              activeTab === 'restaurants'
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 glow-blue'
                : 'text-white/70 hover:text-white'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="font-medium">Restaurants</span>
          </motion.button>
        </motion.div>

        {/* Filters */}
        <motion.div
          className="flex flex-wrap gap-3 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {priceFilterOptions.map((option) => (
            <motion.button
              key={option.id}
              onClick={() => setPriceFilter(option.id as any)}
              className={`px-4 py-2 rounded-xl text-sm transition-all ${
                priceFilter === option.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 glow-blue'
                  : 'glass hover:glass-strong'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-white font-medium">{option.label}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Sort Options */}
        <motion.div
          className="flex space-x-3 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <motion.button
            onClick={() => setSortBy('rating')}
            className={`px-4 py-2 rounded-xl text-sm transition-all ${
              sortBy === 'rating'
                ? 'bg-gradient-to-r from-pink-500 to-purple-600 glow-pink'
                : 'glass hover:glass-strong'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-white font-medium">Best Rated</span>
          </motion.button>
          <motion.button
            onClick={() => setSortBy('price')}
            className={`px-4 py-2 rounded-xl text-sm transition-all ${
              sortBy === 'price'
                ? 'bg-gradient-to-r from-pink-500 to-purple-600 glow-pink'
                : 'glass hover:glass-strong'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-white font-medium">Best Price</span>
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Content */}
      <div className="px-6 pb-20">
        {activeTab === 'hotels' ? (
          <div className="grid grid-cols-1 gap-6">
            {filteredHotels.map((hotel, index) => (
              <motion.div
                key={hotel.id}
                className="glass-strong rounded-2xl overflow-hidden glow-purple hover:scale-105 transition-transform duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5 }}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-white font-bold text-lg">{hotel.name}</h3>
                        <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${getPriceRangeColor(hotel.priceRange)} text-white text-xs font-medium`}>
                          {hotel.priceRange.replace('-', ' ').toUpperCase()}
                        </div>
                      </div>
                      <div className="flex items-center space-x-1 text-white/60 text-sm mb-2">
                        <MapPin className="w-4 h-4" />
                        <span>{hotel.location}</span>
                      </div>
                      <div className="flex items-center space-x-1 mb-3">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-white font-medium">{hotel.rating}</span>
                        <span className="text-white/60 text-sm">rating</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-bold text-xl">${hotel.pricePerNight}</p>
                      <p className="text-white/60 text-sm">per night</p>
                    </div>
                  </div>

                  <p className="text-white/80 text-sm mb-4">{hotel.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {hotel.amenities.slice(0, 4).map((amenity, amenityIndex) => {
                      const IconComponent = getAmenityIcon(amenity);
                      return (
                        <div
                          key={amenityIndex}
                          className="flex items-center space-x-2 px-3 py-2 bg-white/10 rounded-lg"
                        >
                          <IconComponent className="w-3 h-3 text-blue-400" />
                          <span className="text-white/80 text-xs">{amenity}</span>
                        </div>
                      );
                    })}
                    {hotel.amenities.length > 4 && (
                      <div className="px-3 py-2 bg-white/10 rounded-lg">
                        <span className="text-white/80 text-xs">+{hotel.amenities.length - 4} more</span>
                      </div>
                    )}
                  </div>

                  <motion.button
                    className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white font-medium"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onNavigate('booking')}
                  >
                    Select This Hotel
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredRestaurants.map((restaurant, index) => (
              <motion.div
                key={restaurant.id}
                className="glass-strong rounded-2xl overflow-hidden glow-pink hover:scale-105 transition-transform duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5 }}
              >
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-white font-bold">{restaurant.name}</h3>
                        <div className={`px-2 py-1 rounded-full bg-gradient-to-r ${getPriceRangeColor(restaurant.priceRange)} text-white text-xs font-medium`}>
                          {restaurant.priceRange.replace('-', ' ').toUpperCase()}
                        </div>
                      </div>
                      <div className="flex items-center space-x-1 text-white/60 text-sm mb-1">
                        <MapPin className="w-3 h-3" />
                        <span>{restaurant.location}</span>
                      </div>
                      <div className="flex items-center space-x-1 mb-2">
                        <Star className="w-3 h-3 text-yellow-400 fill-current" />
                        <span className="text-white font-medium text-sm">{restaurant.rating}</span>
                        <span className="text-blue-400 text-sm">• {restaurant.cuisine}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-bold">${restaurant.averagePrice}</p>
                      <p className="text-white/60 text-xs">avg per person</p>
                    </div>
                  </div>

                  <p className="text-white/80 text-sm mb-3">{restaurant.description}</p>

                  <div className="mb-4">
                    <p className="text-white/60 text-xs mb-2">Specialties:</p>
                    <div className="flex flex-wrap gap-1">
                      {restaurant.specialties.slice(0, 3).map((specialty, specIndex) => (
                        <span
                          key={specIndex}
                          className="px-2 py-1 bg-orange-500/20 rounded text-orange-300 text-xs"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  <motion.button
                    className="w-full py-2 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl text-white font-medium text-sm"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Add to Itinerary
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Results Counter */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <p className="text-white/60 text-sm">
            Showing {activeTab === 'hotels' ? filteredHotels.length : filteredRestaurants.length} {activeTab} 
            {priceFilter !== 'all' && ` in ${priceFilter.replace('-', ' ')} range`}
          </p>
        </motion.div>
      </div>
    </div>
  );
};