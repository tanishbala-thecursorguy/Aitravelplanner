import React from 'react';
import { motion } from 'motion/react';
import { Search, Plane, Hotel, Car, MapPin, ChevronRight, Star, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomeScreenProps {
  onNavigate: (screen: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  const destinations = [
    {
      id: 1,
      name: "Maldives Paradise",
      location: "Indian Ocean",
      image: "https://images.unsplash.com/photo-1702743599501-a821d0b38b66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwcGFyYWRpc2V8ZW58MXx8fHwxNzU3NzQxNjE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price: "$2,499",
      rating: 4.9,
      type: "Beach Paradise"
    },
    {
      id: 2,
      name: "Swiss Alps Adventure",
      location: "Switzerland",
      image: "https://images.unsplash.com/photo-1631684181713-e697596d2165?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZSUyMGFkdmVudHVyZXxlbnwxfHx8fDE3NTc3Nzc1ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price: "$1,899",
      rating: 4.8,
      type: "Mountain Adventure"
    },
    {
      id: 3,
      name: "Tokyo Neon Nights",
      location: "Japan",
      image: "https://images.unsplash.com/photo-1740313503651-2dc67b10fe5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b2t5byUyMGNpdHklMjBza3lsaW5lJTIwbmlnaHR8ZW58MXx8fHwxNzU3Nzk3ODU2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price: "$1,599",
      rating: 4.7,
      type: "City Experience"
    }
  ];

  const quickActions = [
    { icon: Plane, label: "Flights", color: "from-blue-500 to-blue-600", action: "explore" },
    { icon: Hotel, label: "Hotels", color: "from-purple-500 to-purple-600", action: "accommodation" },
    { icon: Car, label: "Rentals", color: "from-pink-500 to-pink-600", action: "explore" },
    { icon: MapPin, label: "Explore", color: "from-cyan-500 to-cyan-600", action: "explore" }
  ];

  return (
    <div className="min-h-screen overflow-y-auto">
      {/* Header */}
      <motion.div
        className="p-6 pt-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <motion.h1
              className="text-2xl font-bold text-white mb-1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Hi Jake! ✈️
            </motion.h1>
            <motion.p
              className="text-white/70"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Ready for your next adventure?
            </motion.p>
          </div>
          
          <motion.div
            className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center glass-strong"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            whileHover={{ scale: 1.1 }}
          >
            <span className="text-white font-bold">J</span>
          </motion.div>
        </div>

        {/* Search Bar */}
        <motion.div
          className="relative mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <div className="glass-strong rounded-2xl p-4 glow-blue">
            <div className="flex items-center space-x-3">
              <Search className="w-5 h-5 text-blue-400" />
              <input
                type="text"
                placeholder="Where would you like to go?"
                className="flex-1 bg-transparent text-white placeholder-white/50 outline-none"
              />
              <motion.button
                className="bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-2 rounded-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <TrendingUp className="w-4 h-4 text-white" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <div className="grid grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <motion.button
                key={action.label}
                className="flex flex-col items-center space-y-2 p-4 glass rounded-xl hover:glass-strong transition-all"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate(action.action)}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center glow-blue`}>
                  <action.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-white/80 text-sm">{action.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Hero Carousel */}
      <motion.div
        className="px-6 mb-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">Trending Destinations</h2>
          <motion.button
            className="flex items-center space-x-1 text-blue-400"
            whileHover={{ x: 5 }}
            onClick={() => onNavigate('explore')}
          >
            <span className="text-sm">View all</span>
            <ChevronRight className="w-4 h-4" />
          </motion.button>
        </div>

        <div className="flex space-x-4 overflow-x-auto pb-4">
          {destinations.map((destination, index) => (
            <motion.div
              key={destination.id}
              className="flex-shrink-0 w-80 glass-strong rounded-2xl overflow-hidden glow-purple"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 + index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.02, y: -5 }}
              onClick={() => onNavigate('booking')}
            >
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg px-2 py-1">
                  <div className="flex items-center space-x-1">
                    <Star className="w-3 h-3 text-yellow-400 fill-current" />
                    <span className="text-white text-xs">{destination.rating}</span>
                  </div>
                </div>
                <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg px-3 py-1">
                  <span className="text-white text-xs font-medium">{destination.type}</span>
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="text-white font-bold mb-1">{destination.name}</h3>
                <p className="text-white/60 text-sm mb-3">{destination.location}</p>
                <div className="flex items-center justify-between">
                  <span className="text-white/80 text-sm">Starting from</span>
                  <span className="text-white font-bold">{destination.price}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* AI Suggestions */}
      <motion.div
        className="px-6 pb-20"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <h2 className="text-xl font-bold text-white mb-4">AI Recommendations</h2>
        <div className="glass-strong rounded-2xl p-4 glow-pink">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-sm font-bold">AI</span>
            </div>
            <div className="flex-1">
              <p className="text-white/90 mb-3">
                Based on your previous trips and preferences, I recommend exploring Japan in spring for cherry blossoms. Perfect timing and great deals available!
              </p>
              <motion.button
                className="bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-2 rounded-xl text-white text-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('chat')}
              >
                Tell me more
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};