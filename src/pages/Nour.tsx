
import React, { useState, useRef, useEffect } from 'react';
import { Send, Heart, Calendar, CheckSquare, Gift, Search, Sparkles, Smile } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

interface Message {
  id: string;
  type: 'user' | 'nour';
  content: string;
  timestamp: Date;
  actions?: MessageAction[];
  suggestions?: VendorSuggestion[];
}

interface MessageAction {
  id: string;
  label: string;
  type: 'task' | 'wishlist' | 'explore' | 'vendor';
  data?: any;
}

interface VendorSuggestion {
  id: string;
  name: string;
  category: string;
  price: string;
  rating: number;
  image: string;
}

const Nour = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'nour',
      content: "Hello beautiful! 💗 I'm Nour, your personal wedding planning companion. I'm here to help you create the perfect celebration! What would you like to work on today?",
      timestamp: new Date(),
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Mock user data - in real app this would come from context/API
  const userData = {
    weddingDate: '2024-09-15',
    city: 'Alexandria',
    name: 'Nada'
  };

  const suggestedPrompts = [
    "Help me plan my timeline",
    "I need vendor suggestions",
    "Add gift ideas to my wishlist",
    "I'm feeling overwhelmed",
    "Show me photographers"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateNourResponse = async (userMessage: string): Promise<Message> => {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const lowerMessage = userMessage.toLowerCase();
    
    // Task management responses
    if (lowerMessage.includes('task') || lowerMessage.includes('timeline') || lowerMessage.includes('plan')) {
      return {
        id: Date.now().toString(),
        type: 'nour',
        content: "I'd love to help you organize your wedding tasks! 📋 What specific task would you like me to add to your timeline? For example, 'Book makeup trial' or 'Order wedding invitations'.",
        timestamp: new Date(),
        actions: [
          { id: '1', label: 'View My Timeline', type: 'task' }
        ]
      };
    }

    // Vendor discovery responses
    if (lowerMessage.includes('photographer') || lowerMessage.includes('vendor') || lowerMessage.includes('show me')) {
      return {
        id: Date.now().toString(),
        type: 'nour',
        content: "Perfect! I found some amazing photographers in Alexandria for you! 📸✨ Here are my top recommendations:",
        timestamp: new Date(),
        suggestions: [
          {
            id: '1',
            name: 'Perfect Shots Studio',
            category: 'Photography',
            price: 'EGP 3,500',
            rating: 4.8,
            image: 'https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?w=100&h=100&fit=crop'
          },
          {
            id: '2',
            name: 'Dream Capture Co.',
            category: 'Photography',
            price: 'EGP 4,200',
            rating: 4.9,
            image: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=100&h=100&fit=crop'
          }
        ],
        actions: [
          { id: '2', label: 'Explore More Photographers', type: 'explore', data: { category: 'photographer', city: 'Alexandria' } }
        ]
      };
    }

    // Wishlist suggestions
    if (lowerMessage.includes('gift') || lowerMessage.includes('wishlist') || lowerMessage.includes('registry')) {
      return {
        id: Date.now().toString(),
        type: 'nour',
        content: "Let me suggest some beautiful gift ideas for your registry! 🎁 These are perfect for newlyweds:",
        timestamp: new Date(),
        actions: [
          { id: '3', label: 'Add Kitchen Set', type: 'wishlist', data: { name: 'Complete Kitchen Set', price: 2500 } },
          { id: '4', label: 'Add Bedding Set', type: 'wishlist', data: { name: 'Luxury Bedding Set', price: 1800 } },
          { id: '5', label: 'View My Registry', type: 'wishlist' }
        ]
      };
    }

    // Emotional support
    if (lowerMessage.includes('stress') || lowerMessage.includes('overwhelm') || lowerMessage.includes('anxious') || lowerMessage.includes('worried')) {
      return {
        id: Date.now().toString(),
        type: 'nour',
        content: "Oh sweetie, I can feel that you're going through a lot right now. 💕 Remember, wedding planning should be joyful, not stressful! You're doing absolutely amazing, and every beautiful detail will come together perfectly. Let's tackle this one small step at a time. What's the one thing worrying you most right now?",
        timestamp: new Date(),
        actions: [
          { id: '6', label: 'Simplify My Tasks', type: 'task' },
          { id: '7', label: 'Show Relaxing Tips', type: 'task' }
        ]
      };
    }

    // Default friendly response
    return {
      id: Date.now().toString(),
      type: 'nour',
      content: "I'm here to help make your wedding planning journey as smooth and beautiful as possible! 💗 Would you like me to help you with tasks, find vendors, add items to your wishlist, or just chat about your plans?",
      timestamp: new Date(),
      actions: [
        { id: '8', label: 'Plan My Timeline', type: 'task' },
        { id: '9', label: 'Find Vendors', type: 'explore' },
        { id: '10', label: 'Manage Wishlist', type: 'wishlist' }
      ]
    };
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    try {
      const nourResponse = await generateNourResponse(inputMessage);
      setMessages(prev => [...prev, nourResponse]);
    } catch (error) {
      console.error('Error generating response:', error);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSuggestedPrompt = (prompt: string) => {
    setInputMessage(prompt);
  };

  const handleMessageAction = (action: MessageAction) => {
    switch (action.type) {
      case 'task':
        navigate('/todo');
        break;
      case 'wishlist':
        navigate('/wishes');
        break;
      case 'explore':
        if (action.data) {
          const params = new URLSearchParams();
          if (action.data.category) params.set('category', action.data.category);
          if (action.data.city) params.set('city', action.data.city);
          navigate(`/explore?${params.toString()}`);
        } else {
          navigate('/explore');
        }
        break;
      case 'vendor':
        navigate(`/vendor/${action.data?.id}`);
        break;
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-red-50 flex flex-col">
      {/* Header */}
      <div className="bg-white/95 backdrop-blur-sm border-b border-pink-100 p-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Nour</h1>
              <p className="text-sm text-gray-600">Your Wedding Assistant</p>
            </div>
          </div>
          
          {/* Wedding Info */}
          <div className="hidden md:flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>Sep 15, 2024</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckSquare className="w-4 h-4" />
              <span>12 tasks remaining</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-4xl mx-auto space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                {message.type === 'nour' && (
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center">
                      <Heart className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">Nour</span>
                    <span className="text-xs text-gray-500">{formatTime(message.timestamp)}</span>
                  </div>
                )}
                
                <div
                  className={`rounded-2xl px-4 py-3 ${
                    message.type === 'user'
                      ? 'bg-red-600 text-white ml-auto'
                      : 'bg-white border border-pink-100 text-gray-800'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{message.content}</p>
                  
                  {/* Vendor Suggestions */}
                  {message.suggestions && (
                    <div className="mt-3 space-y-2">
                      {message.suggestions.map((vendor) => (
                        <div key={vendor.id} className="bg-pink-50 rounded-lg p-3 border border-pink-100">
                          <div className="flex items-center gap-3">
                            <img
                              src={vendor.image}
                              alt={vendor.name}
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-800">{vendor.name}</h4>
                              <p className="text-sm text-gray-600">{vendor.category}</p>
                              <p className="text-sm font-medium text-red-600">{vendor.price}</p>
                            </div>
                            <Button
                              size="sm"
                              onClick={() => navigate(`/vendor/${vendor.id}`)}
                              className="bg-red-600 hover:bg-red-700"
                            >
                              View Profile
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {/* Action Buttons */}
                  {message.actions && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {message.actions.map((action) => (
                        <Button
                          key={action.id}
                          size="sm"
                          variant="outline"
                          onClick={() => handleMessageAction(action)}
                          className="border-pink-200 hover:bg-pink-50"
                        >
                          {action.label}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
                
                {message.type === 'user' && (
                  <div className="flex items-center justify-end gap-2 mt-2">
                    <span className="text-xs text-gray-500">{formatTime(message.timestamp)}</span>
                    <span className="text-sm font-medium text-gray-700">You</span>
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Heart className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">Nour</span>
              </div>
              <div className="bg-white border border-pink-100 rounded-2xl px-4 py-3 ml-12">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Suggested Prompts */}
      <div className="p-4 border-t border-pink-100 bg-white/50">
        <div className="max-w-4xl mx-auto">
          <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
            {suggestedPrompts.map((prompt, index) => (
              <Button
                key={index}
                size="sm"
                variant="outline"
                onClick={() => handleSuggestedPrompt(prompt)}
                className="whitespace-nowrap border-pink-200 hover:bg-pink-50 flex-shrink-0"
              >
                {prompt}
              </Button>
            ))}
          </div>
          
          {/* Input Area */}
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask Nour anything about your wedding..."
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="pr-12 border-pink-200 focus:border-red-400 focus:ring-red-400"
              />
              <Button
                size="sm"
                variant="ghost"
                className="absolute right-1 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <Smile className="w-4 h-4" />
              </Button>
            </div>
            <Button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isTyping}
              className="bg-red-600 hover:bg-red-700 text-white px-6"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nour;
