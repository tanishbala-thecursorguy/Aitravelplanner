import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Plane, Hotel, Car, MapPin, Calendar, Users, CreditCard, Check, Shield, Star } from 'lucide-react';

interface BookingScreenProps {
  onNavigate: (screen: string) => void;
  onBack: () => void;
}

export const BookingScreen: React.FC<BookingScreenProps> = ({ onNavigate, onBack }) => {
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [showSuccess, setShowSuccess] = useState(false);

  const [selectedAccommodation, setSelectedAccommodation] = useState('mid-range');
  
  const accommodationOptions = {
    'budget': {
      hotel: 'Sakura Hostel Shibuya',
      pricePerNight: 35,
      details: ['Shared Room', 'Free WiFi', 'Shared Kitchen', 'Common Areas'],
      rating: 4.2
    },
    'mid-range': {
      hotel: 'Hotel Metropolitan Tokyo',
      pricePerNight: 180,
      details: ['Private Room', 'Free WiFi', 'Fitness Center', 'Restaurant'],
      rating: 4.5
    },
    'luxury': {
      hotel: 'The Ritz-Carlton Tokyo',
      pricePerNight: 650,
      details: ['Luxury Suite', 'Spa Access', 'Club Lounge', 'City Views', 'Butler Service'],
      rating: 4.9
    }
  };

  const selectedHotel = accommodationOptions[selectedAccommodation];

  const bookingItems = [
    {
      id: 'flight',
      type: 'Flight',
      icon: Plane,
      title: 'Round-trip to Tokyo',
      subtitle: 'JFK → NRT • Mar 15-22',
      price: 899,
      details: ['Economy Class', 'Direct Flight', 'Free Cancellation'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'hotel',
      type: 'Hotel',
      icon: Hotel,
      title: selectedHotel.hotel,
      subtitle: `Shibuya • 7 nights • ${selectedHotel.rating}★`,
      price: selectedHotel.pricePerNight * 7,
      details: selectedHotel.details,
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'transport',
      type: 'Transport',
      icon: Car,
      title: 'Airport Transfer + JR Pass',
      subtitle: '7-day unlimited travel',
      price: 140,
      details: ['Private Transfer', '7-Day JR Pass', 'City Transport'],
      color: 'from-pink-500 to-pink-600'
    }
  ];

  const subtotal = bookingItems.reduce((sum, item) => sum + item.price, 0);
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;

  const handleBooking = () => {
    setShowSuccess(true);
    setTimeout(() => {
      onNavigate('home');
    }, 3000);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="w-24 h-24 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center mx-auto mb-6 glow-blue"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6, type: "spring" }}
          >
            <Check className="w-12 h-12 text-white" />
          </motion.div>
          
          <motion.h1
            className="text-3xl font-bold text-white mb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Booking Confirmed!
          </motion.h1>
          
          <motion.p
            className="text-white/70 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            Your Tokyo adventure is all set. Check your email for details.
          </motion.p>
          
          <motion.div
            className="glass-strong rounded-2xl p-4 max-w-sm mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <p className="text-white font-medium mb-1">Booking Reference</p>
            <p className="text-blue-400 font-bold">GM-TKY-2024-789</p>
          </motion.div>
        </motion.div>
      </div>
    );
  }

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
          
          <h1 className="text-xl font-bold text-white">Complete Booking</h1>
          
          <div className="w-10" />
        </div>
      </motion.div>

      <div className="px-6 pb-20">
        {/* Trip Summary */}
        <motion.div
          className="glass-strong rounded-2xl p-4 glow-blue mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-white font-bold mb-1">Tokyo Adventure</h2>
              <div className="flex items-center space-x-4 text-white/70 text-sm">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>Mar 15-22</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="w-4 h-4" />
                  <span>2 Travelers</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPin className="w-4 h-4" />
                  <span>Tokyo, Japan</span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-white font-medium">4.8</span>
            </div>
          </div>
        </motion.div>

        {/* Accommodation Selection */}
        <motion.div
          className="glass-strong rounded-2xl p-4 glow-blue mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h3 className="text-white font-bold mb-4">Choose Accommodation</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {Object.entries(accommodationOptions).map(([key, option]) => (
              <motion.button
                key={key}
                onClick={() => setSelectedAccommodation(key)}
                className={`p-3 rounded-xl border transition-all ${
                  selectedAccommodation === key
                    ? 'border-blue-400 bg-blue-400/20 glow-blue'
                    : 'border-white/20 bg-white/5'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="text-left">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-white font-medium text-sm capitalize">{key}</h4>
                    <div className="flex items-center space-x-1">
                      <Star className="w-3 h-3 text-yellow-400 fill-current" />
                      <span className="text-white text-xs">{option.rating}</span>
                    </div>
                  </div>
                  <p className="text-white/60 text-xs mb-2">{option.hotel}</p>
                  <p className="text-blue-400 font-bold text-sm">${option.pricePerNight}/night</p>
                  <p className="text-green-400 text-xs">Total: ${option.pricePerNight * 7}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Booking Items */}
        <div className="space-y-4 mb-6">
          {bookingItems.map((item, index) => (
            <motion.div
              key={item.id}
              className="glass-strong rounded-2xl overflow-hidden glow-purple"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
            >
              <div className="p-4">
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0`}>
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-xs text-blue-400 font-medium uppercase tracking-wide">{item.type}</span>
                          {item.type === 'Hotel' && selectedAccommodation && (
                            <span className={`text-xs px-2 py-1 rounded-full capitalize ${
                              selectedAccommodation === 'budget' ? 'bg-green-500/20 text-green-400' :
                              selectedAccommodation === 'mid-range' ? 'bg-blue-500/20 text-blue-400' :
                              'bg-yellow-500/20 text-yellow-400'
                            }`}>
                              {selectedAccommodation}
                            </span>
                          )}
                        </div>
                        <h3 className="text-white font-medium">{item.title}</h3>
                        <p className="text-white/60 text-sm">{item.subtitle}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-white font-bold">${item.price}</p>
                        <p className="text-white/60 text-xs">
                          {item.type === 'Hotel' ? 'total (7 nights)' : 'per person'}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mt-3">
                      {item.details.map((detail, detailIndex) => (
                        <span
                          key={detailIndex}
                          className="px-2 py-1 bg-white/10 rounded-lg text-white/80 text-xs"
                        >
                          {detail}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Price Breakdown */}
        <motion.div
          className="glass-strong rounded-2xl p-4 glow-pink mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <h3 className="text-white font-bold mb-4">Price Breakdown</h3>
          
          <div className="space-y-3">
            {bookingItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between">
                <span className="text-white/70">{item.title}</span>
                <span className="text-white">${item.price}</span>
              </div>
            ))}
            
            <div className="border-t border-white/20 pt-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white/70">Subtotal</span>
                <span className="text-white">${subtotal}</span>
              </div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-white/70">Taxes & Fees</span>
                <span className="text-white">${tax}</span>
              </div>
              <div className="flex items-center justify-between border-t border-white/20 pt-3">
                <span className="text-white font-bold">Total</span>
                <span className="text-white font-bold text-xl">${total}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Payment Method */}
        <motion.div
          className="glass-strong rounded-2xl p-4 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <h3 className="text-white font-bold mb-4">Payment Method</h3>
          
          <div className="space-y-3">
            <motion.button
              onClick={() => setSelectedPayment('card')}
              className={`w-full p-3 rounded-xl border transition-all ${
                selectedPayment === 'card'
                  ? 'border-blue-400 bg-blue-400/20'
                  : 'border-white/20 bg-white/5'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center space-x-3">
                <CreditCard className="w-5 h-5 text-white" />
                <div className="text-left">
                  <p className="text-white font-medium">Credit Card</p>
                  <p className="text-white/60 text-sm">**** **** **** 4242</p>
                </div>
              </div>
            </motion.button>
            
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Card Number"
                className="px-3 py-2 glass rounded-lg text-white placeholder-white/50 outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="text"
                placeholder="MM/YY"
                className="px-3 py-2 glass rounded-lg text-white placeholder-white/50 outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>
        </motion.div>

        {/* Security Notice */}
        <motion.div
          className="flex items-center space-x-3 glass rounded-xl p-3 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <Shield className="w-5 h-5 text-green-400" />
          <div>
            <p className="text-white/90 text-sm">Secure Payment</p>
            <p className="text-white/60 text-xs">Your payment information is encrypted and secure</p>
          </div>
        </motion.div>

        {/* Book Now Button */}
        <motion.button
          onClick={handleBooking}
          className="w-full py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl glass-strong pulse-glow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center justify-center space-x-3">
            <CreditCard className="w-5 h-5 text-white" />
            <span className="text-white font-bold">Pay Now - ${total}</span>
          </div>
        </motion.button>

        <motion.p
          className="text-center text-white/60 text-xs mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
        >
          By completing this booking, you agree to our Terms of Service and Privacy Policy
        </motion.p>
      </div>
    </div>
  );
};