import React, { useState } from 'react';
import { motion, Reorder } from 'motion/react';
import { ArrowLeft, Plus, MapPin, Clock, Sparkles, Calendar, Users } from 'lucide-react';

interface ItineraryScreenProps {
  onNavigate: (screen: string) => void;
  onBack: () => void;
}

interface ItineraryItem {
  id: string;
  title: string;
  time: string;
  location: string;
  type: 'activity' | 'meal' | 'transport' | 'accommodation';
  description: string;
}

interface DayItinerary {
  day: number;
  date: string;
  items: ItineraryItem[];
}

export const ItineraryScreen: React.FC<ItineraryScreenProps> = ({ onNavigate, onBack }) => {
  const [itinerary, setItinerary] = useState<DayItinerary[]>([
    {
      day: 1,
      date: "March 15, 2024",
      items: [
        {
          id: "1",
          title: "Arrival at Tokyo Haneda",
          time: "14:30",
          location: "Haneda Airport",
          type: "transport",
          description: "Flight from New York"
        },
        {
          id: "2",
          title: "Check-in at Hotel",
          time: "16:00",
          location: "Shibuya District",
          type: "accommodation",
          description: "The Strings by InterContinental"
        },
        {
          id: "3",
          title: "Shibuya Crossing Experience",
          time: "18:00",
          location: "Shibuya",
          type: "activity",
          description: "Famous crossing and city views"
        },
        {
          id: "4",
          title: "Dinner at Izakaya",
          time: "20:00",
          location: "Shibuya",
          type: "meal",
          description: "Traditional Japanese cuisine"
        }
      ]
    },
    {
      day: 2,
      date: "March 16, 2024",
      items: [
        {
          id: "5",
          title: "Visit Senso-ji Temple",
          time: "09:00",
          location: "Asakusa",
          type: "activity",
          description: "Historic Buddhist temple"
        },
        {
          id: "6",
          title: "Lunch at Ramen Shop",
          time: "12:30",
          location: "Asakusa",
          type: "meal",
          description: "Authentic Tokyo ramen"
        }
      ]
    }
  ]);

  const [selectedDay, setSelectedDay] = useState(1);

  const aiSuggestions = [
    {
      id: "suggest-1",
      title: "Add Tsukiji Fish Market",
      description: "Perfect for morning visit - fresh sushi breakfast",
      time: "06:00",
      type: "activity",
      priceRange: "Budget ($10-15)",
      category: "Cultural Experience"
    },
    {
      id: "suggest-2", 
      title: "Add Meiji Shrine",
      description: "Peaceful shrine experience in urban forest",
      time: "15:00",
      type: "activity",
      priceRange: "Free",
      category: "Spiritual & Nature"
    },
    {
      id: "suggest-3",
      title: "Add Michelin Sushi Dinner",
      description: "World-class sushi at Sukiyabashi Jiro",
      time: "19:00",
      type: "meal",
      priceRange: "Premium ($250-400)",
      category: "Fine Dining"
    },
    {
      id: "suggest-4",
      title: "Add Tokyo Skytree Visit",
      description: "Panoramic city views from tallest tower",
      time: "17:00",
      type: "activity",
      priceRange: "Mid-range ($25-35)",
      category: "Sightseeing"
    },
    {
      id: "suggest-5",
      title: "Add Ramen Crawl in Golden Gai",
      description: "Authentic ramen at tiny local joints",
      time: "21:00",
      type: "meal",
      priceRange: "Budget ($8-15 per bowl)",
      category: "Street Food"
    },
    {
      id: "suggest-6",
      title: "Add Onsen Experience",
      description: "Traditional hot spring bath at Oedo Onsen",
      time: "20:00",
      type: "activity",
      priceRange: "Mid-range ($20-30)",
      category: "Wellness & Relaxation"
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'activity': return 'from-blue-500 to-blue-600';
      case 'meal': return 'from-orange-500 to-orange-600';
      case 'transport': return 'from-purple-500 to-purple-600';
      case 'accommodation': return 'from-green-500 to-green-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'activity': return MapPin;
      case 'meal': return Users;
      case 'transport': return Clock;
      case 'accommodation': return Calendar;
      default: return MapPin;
    }
  };

  const updateDayItems = (dayIndex: number, newItems: ItineraryItem[]) => {
    setItinerary(prev => prev.map((day, index) => 
      index === dayIndex ? { ...day, items: newItems } : day
    ));
  };

  const addSuggestionToDay = (suggestion: any, dayIndex: number) => {
    const newItem: ItineraryItem = {
      id: `item-${Date.now()}`,
      title: suggestion.title,
      time: suggestion.time,
      location: "Tokyo",
      type: suggestion.type,
      description: suggestion.description
    };

    setItinerary(prev => prev.map((day, index) => 
      index === dayIndex 
        ? { ...day, items: [...day.items, newItem] }
        : day
    ));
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
          
          <h1 className="text-xl font-bold text-white">Tokyo Itinerary</h1>
          
          <motion.button
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl glass-strong"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('booking')}
          >
            <span className="text-white text-sm font-medium">Book Trip</span>
          </motion.button>
        </div>

        {/* Trip Info */}
        <motion.div
          className="glass-strong rounded-2xl p-4 glow-blue mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-white font-bold mb-1">7-Day Tokyo Adventure</h2>
              <p className="text-white/70 text-sm">March 15 - 22, 2024</p>
            </div>
            <div className="text-right">
              <p className="text-white/70 text-sm">Total Cost</p>
              <p className="text-white font-bold">$1,599</p>
            </div>
          </div>
        </motion.div>

        {/* Day Selector */}
        <motion.div
          className="flex space-x-3 overflow-x-auto pb-2 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {itinerary.map((day, index) => (
            <motion.button
              key={day.day}
              onClick={() => setSelectedDay(day.day)}
              className={`flex-shrink-0 px-4 py-3 rounded-xl transition-all ${
                selectedDay === day.day
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 glow-blue'
                  : 'glass hover:glass-strong'
              }`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="text-center">
                <p className="text-white font-medium">Day {day.day}</p>
                <p className="text-white/70 text-xs">Mar {14 + day.day}</p>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </motion.div>

      <div className="flex-1 px-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Current Day Itinerary */}
          <div className="lg:col-span-2">
            <motion.div
              className="mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <h3 className="text-white font-bold mb-2">
                Day {selectedDay} - {itinerary.find(d => d.day === selectedDay)?.date}
              </h3>
              <p className="text-white/70 text-sm">Drag and drop to reorder activities</p>
            </motion.div>

            <Reorder.Group
              axis="y"
              values={itinerary.find(d => d.day === selectedDay)?.items || []}
              onReorder={(newItems) => updateDayItems(selectedDay - 1, newItems)}
              className="space-y-3"
            >
              {(itinerary.find(d => d.day === selectedDay)?.items || []).map((item, index) => {
                const IconComponent = getTypeIcon(item.type);
                return (
                  <Reorder.Item
                    key={item.id}
                    value={item}
                    className="cursor-move"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
                  >
                    <motion.div
                      className="glass-strong rounded-2xl p-4 glow-purple hover:scale-105 transition-transform"
                      whileHover={{ y: -2 }}
                      whileDrag={{ scale: 1.02, rotate: 2 }}
                    >
                      <div className="flex items-start space-x-4">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getTypeColor(item.type)} flex items-center justify-center flex-shrink-0`}>
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="text-white font-medium">{item.title}</h4>
                            <span className="text-blue-400 text-sm font-medium">{item.time}</span>
                          </div>
                          
                          <div className="flex items-center space-x-1 text-white/60 text-sm mb-2">
                            <MapPin className="w-3 h-3" />
                            <span>{item.location}</span>
                          </div>
                          
                          <p className="text-white/80 text-sm">{item.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  </Reorder.Item>
                );
              })}
            </Reorder.Group>

            {/* Add Activity Button */}
            <motion.button
              className="w-full mt-4 p-4 glass rounded-2xl border-2 border-dashed border-white/30 hover:border-blue-400 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center justify-center space-x-2 text-white/70">
                <Plus className="w-5 h-5" />
                <span>Add Activity</span>
              </div>
            </motion.button>
          </div>

          {/* AI Suggestions Panel */}
          <div className="lg:col-span-1">
            <motion.div
              className="glass-strong rounded-2xl p-4 glow-pink"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-white font-bold">AI Suggestions</h3>
              </div>

              <p className="text-white/70 text-sm mb-4">
                Based on your preferences and Day {selectedDay} schedule:
              </p>

              <div className="space-y-3">
                {aiSuggestions.map((suggestion, index) => (
                  <motion.div
                    key={suggestion.id}
                    className="glass rounded-xl p-3"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + index * 0.1, duration: 0.4 }}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-white font-medium text-sm">{suggestion.title}</h4>
                      <span className="text-blue-400 text-xs">{suggestion.time}</span>
                    </div>
                    <p className="text-white/70 text-xs mb-2">{suggestion.description}</p>
                    
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-2 py-1 bg-blue-500/20 rounded text-blue-300 text-xs">
                        {suggestion.category}
                      </span>
                      <span className="text-green-400 text-xs font-medium">
                        {suggestion.priceRange}
                      </span>
                    </div>
                    
                    <motion.button
                      onClick={() => addSuggestionToDay(suggestion, selectedDay - 1)}
                      className="w-full px-3 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg text-white text-xs font-medium"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Add to Day {selectedDay}
                    </motion.button>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 mt-4">
                <motion.button
                  className="px-3 py-3 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl text-white font-medium text-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onNavigate('chat')}
                >
                  AI Chat
                </motion.button>
                <motion.button
                  className="px-3 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl text-white font-medium text-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onNavigate('accommodation')}
                >
                  Hotels & Food
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};