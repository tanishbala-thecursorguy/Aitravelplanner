import React from 'react';
import { motion } from 'motion/react';
import { Home, Search, Calendar, MessageCircle, User } from 'lucide-react';

interface BottomNavigationProps {
  currentScreen: string;
  onNavigate: (screen: string) => void;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({ currentScreen, onNavigate }) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'explore', icon: Search, label: 'Explore' },
    { id: 'itinerary', icon: Calendar, label: 'Trips' },
    { id: 'chat', icon: MessageCircle, label: 'AI Chat' },
    { id: 'profile', icon: User, label: 'Profile' }
  ];

  if (currentScreen === 'splash') return null;

  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 z-50"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
    >
      <div className="glass-strong border-t border-white/10 px-6 py-2">
        <div className="flex items-center justify-around">
          {navItems.map((item, index) => {
            const isActive = currentScreen === item.id;
            return (
              <motion.button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="flex flex-col items-center space-y-1 py-2 px-3 rounded-xl transition-all"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <motion.div
                  className={`p-2 rounded-xl transition-all ${
                    isActive 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 glow-blue' 
                      : 'hover:bg-white/10'
                  }`}
                  animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  <item.icon 
                    className={`w-5 h-5 ${
                      isActive ? 'text-white' : 'text-white/60'
                    }`} 
                  />
                </motion.div>
                <span 
                  className={`text-xs ${
                    isActive ? 'text-white font-medium' : 'text-white/60'
                  }`}
                >
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};