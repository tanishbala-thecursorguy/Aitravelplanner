import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Send, Sparkles, MapPin, Calendar, Clock, Plane } from 'lucide-react';

interface ChatScreenProps {
  onNavigate: (screen: string) => void;
  onBack: () => void;
}

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  suggestions?: string[];
}

export const ChatScreen: React.FC<ChatScreenProps> = ({ onNavigate, onBack }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi Jake! I'm your AI travel assistant. I can help you plan your perfect trip, find the best deals, and answer any travel questions you have. What would you like to explore today?",
      isUser: false,
      timestamp: new Date(),
      suggestions: [
        "Best time to visit Tokyo",
        "Plan 7-day Italy trip",
        "Budget travel tips",
        "Family-friendly destinations"
      ]
    }
  ]);
  
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(text);
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  const generateAIResponse = (userText: string): Message => {
    const responses = [
      {
        condition: (text: string) => text.toLowerCase().includes('tokyo') || text.toLowerCase().includes('japan'),
        response: "Tokyo is amazing! The best time to visit is during spring (March-May) for cherry blossoms or fall (September-November) for pleasant weather. I'd recommend staying in Shibuya or Shinjuku for easy access to attractions. Would you like me to create a detailed itinerary?",
        suggestions: ["Create Tokyo itinerary", "Best Tokyo neighborhoods", "Tokyo food guide", "Transportation in Tokyo"]
      },
      {
        condition: (text: string) => text.toLowerCase().includes('italy') || text.toLowerCase().includes('rome'),
        response: "Italy offers incredible diversity! For a 7-day trip, I suggest: Rome (2 days) → Florence (2 days) → Venice (1 day) → Cinque Terre (2 days). The best time is April-June or September-October. Budget around $150-200/day including accommodation. Shall I book flights and hotels?",
        suggestions: ["Book Italy trip", "Italian food experiences", "Best Italy routes", "Italy travel budget"]
      },
      {
        condition: (text: string) => text.toLowerCase().includes('budget') || text.toLowerCase().includes('cheap'),
        response: "Great question! Here are my top budget travel tips: 1) Book flights 6-8 weeks ahead, 2) Travel during shoulder seasons, 3) Use public transport, 4) Stay in hostels or Airbnb, 5) Cook some meals yourself. What's your destination and budget range?",
        suggestions: ["Cheap flight alerts", "Budget destinations", "Hostel recommendations", "Free activities guide"]
      },
      {
        condition: (text: string) => text.toLowerCase().includes('family') || text.toLowerCase().includes('kids'),
        response: "Family travel can be so rewarding! I recommend destinations like Orlando (theme parks), Costa Rica (nature & adventure), or Greece (beaches & history). Key tips: book family rooms, pack entertainment for flights, and plan kid-friendly activities. How old are your children?",
        suggestions: ["Family destinations", "Kid-friendly hotels", "Family travel tips", "Theme park guides"]
      }
    ];

    const matchedResponse = responses.find(r => r.condition(userText));
    
    if (matchedResponse) {
      return {
        id: Date.now().toString(),
        text: matchedResponse.response,
        isUser: false,
        timestamp: new Date(),
        suggestions: matchedResponse.suggestions
      };
    }

    // Default response
    return {
      id: Date.now().toString(),
      text: "That's interesting! I'd love to help you with that. Can you tell me more about what you're looking for? Are you planning a specific trip, looking for destination recommendations, or need help with booking?",
      isUser: false,
      timestamp: new Date(),
      suggestions: ["Plan a trip", "Find destinations", "Get travel tips", "Book flights"]
    };
  };

  const TypingIndicator = () => (
    <motion.div
      className="flex items-center space-x-2 p-3"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
    >
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center flex-shrink-0">
        <Sparkles className="w-4 h-4 text-white" />
      </div>
      <div className="glass rounded-2xl px-4 py-2">
        <div className="flex space-x-1">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-white/60 rounded-full"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <motion.div
        className="p-6 pt-12 glass-strong border-b border-white/10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center justify-between">
          <motion.button
            onClick={onBack}
            className="w-10 h-10 rounded-xl glass-strong flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </motion.button>
          
          <div className="flex items-center space-x-3">
            <motion.div
              className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center glow-pink"
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Sparkles className="w-5 h-5 text-white" />
            </motion.div>
            <div>
              <h1 className="text-white font-bold">AI Assistant</h1>
              <p className="text-white/60 text-sm">Always here to help</p>
            </div>
          </div>
          
          <div className="w-10" />
        </div>
      </motion.div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <div className={`max-w-[80%] ${message.isUser ? 'order-2' : 'order-1'}`}>
                {!message.isUser && (
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
                      <Sparkles className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-white/60 text-xs">AI Assistant</span>
                  </div>
                )}
                
                <motion.div
                  className={`p-4 rounded-2xl ${
                    message.isUser
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                      : 'glass-strong text-white'
                  }`}
                  whileHover={{ scale: 1.02 }}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  <p className="text-xs opacity-60 mt-2">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </motion.div>

                {/* Suggestions */}
                {message.suggestions && (
                  <motion.div
                    className="flex flex-wrap gap-2 mt-3"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                  >
                    {message.suggestions.map((suggestion, suggestionIndex) => (
                      <motion.button
                        key={suggestionIndex}
                        onClick={() => handleSendMessage(suggestion)}
                        className="px-3 py-2 glass rounded-xl text-white/80 text-xs hover:glass-strong transition-all glow-blue"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {suggestion}
                      </motion.button>
                    ))}
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      <motion.div
        className="px-6 py-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {[
            { icon: MapPin, text: "Find destinations", color: "from-blue-500 to-blue-600" },
            { icon: Calendar, text: "Plan itinerary", color: "from-purple-500 to-purple-600" },
            { icon: Plane, text: "Book flights", color: "from-pink-500 to-pink-600" },
            { icon: Clock, text: "Best time to visit", color: "from-cyan-500 to-cyan-600" }
          ].map((action, index) => (
            <motion.button
              key={index}
              onClick={() => handleSendMessage(action.text)}
              className={`flex-shrink-0 flex items-center space-x-2 px-4 py-2 bg-gradient-to-r ${action.color} rounded-xl glass-strong`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <action.icon className="w-4 h-4 text-white" />
              <span className="text-white text-sm font-medium">{action.text}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Input */}
      <motion.div
        className="p-6 glass-strong border-t border-white/10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        <div className="flex items-center space-x-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputText)}
              placeholder="Ask me anything about travel..."
              className="w-full px-4 py-3 glass rounded-2xl text-white placeholder-white/50 outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          
          <motion.button
            onClick={() => handleSendMessage(inputText)}
            disabled={!inputText.trim()}
            className="w-12 h-12 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed glow-blue"
            whileHover={{ scale: inputText.trim() ? 1.05 : 1 }}
            whileTap={{ scale: inputText.trim() ? 0.95 : 1 }}
          >
            <Send className="w-5 h-5 text-white" />
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};