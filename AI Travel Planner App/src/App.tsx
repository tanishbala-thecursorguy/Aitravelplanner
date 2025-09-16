import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SplashScreen } from './components/SplashScreen';
import { HomeScreen } from './components/HomeScreen';
import { ExploreScreen } from './components/ExploreScreen';
import { ItineraryScreen } from './components/ItineraryScreen';
import { BookingScreen } from './components/BookingScreen';
import { ChatScreen } from './components/ChatScreen';
import { AccommodationScreen } from './components/AccommodationScreen';
import { BottomNavigation } from './components/BottomNavigation';

type Screen = 'splash' | 'home' | 'explore' | 'itinerary' | 'booking' | 'chat' | 'accommodation' | 'profile';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [previousScreen, setPreviousScreen] = useState<Screen>('splash');

  const handleNavigate = (screen: Screen) => {
    setPreviousScreen(currentScreen);
    setCurrentScreen(screen);
  };

  const handleBack = () => {
    if (previousScreen === 'splash') {
      setCurrentScreen('home');
    } else {
      setCurrentScreen(previousScreen);
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onStart={() => handleNavigate('home')} />;
      case 'home':
        return <HomeScreen onNavigate={handleNavigate} />;
      case 'explore':
        return <ExploreScreen onNavigate={handleNavigate} onBack={handleBack} />;
      case 'itinerary':
        return <ItineraryScreen onNavigate={handleNavigate} onBack={handleBack} />;
      case 'booking':
        return <BookingScreen onNavigate={handleNavigate} onBack={handleBack} />;
      case 'chat':
        return <ChatScreen onNavigate={handleNavigate} onBack={handleBack} />;
      case 'accommodation':
        return <AccommodationScreen onNavigate={handleNavigate} onBack={handleBack} />;
      case 'profile':
        return (
          <div className="min-h-screen flex items-center justify-center">
            <motion.div
              className="text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mx-auto mb-6 glow-blue">
                <span className="text-white text-2xl font-bold">J</span>
              </div>
              <h1 className="text-2xl font-bold text-white mb-2">Jake Anderson</h1>
              <p className="text-white/70 mb-6">Adventure Seeker</p>
              
              <div className="glass-strong rounded-2xl p-6 max-w-sm mx-auto">
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-white/70">Trips Planned</span>
                    <span className="text-white font-bold">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/70">Countries Visited</span>
                    <span className="text-white font-bold">8</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/70">Member Since</span>
                    <span className="text-white font-bold">2023</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        );
      default:
        return <HomeScreen onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Floating particles */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.5, 0.2],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2,
            }}
          />
        ))}
        
        {/* Gradient orbs */}
        <motion.div
          className="absolute top-20 right-20 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-full blur-xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        <motion.div
          className="absolute bottom-40 left-10 w-24 h-24 bg-gradient-to-br from-pink-500/20 to-purple-600/20 rounded-full blur-xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      {/* Screen transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="relative z-10 pb-20"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>

      {/* Bottom Navigation */}
      <BottomNavigation 
        currentScreen={currentScreen} 
        onNavigate={handleNavigate} 
      />
    </div>
  );
}