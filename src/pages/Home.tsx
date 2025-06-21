
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, MapPin, Gift, Heart, Bot, Sparkles, X, CheckSquare, Users, Camera, Flower } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const Home = () => {
  const navigate = useNavigate();
  const [showWishlist, setShowWishlist] = useState(true);
  const [showNour, setShowNour] = useState(true);

  const quickActions = [
    { icon: Search, label: 'Find Vendors', action: () => navigate('/explore'), color: 'from-red-500 to-pink-500' },
    { icon: Heart, label: 'Favorites', action: () => navigate('/favorites'), color: 'from-pink-500 to-rose-500' },
    { icon: CheckSquare, label: 'To-Do List', action: () => navigate('/todo'), color: 'from-rose-500 to-red-500' },
  ];

  const weddingStats = [
    { icon: Users, label: 'Vendors Found', count: '150+', color: 'text-red-600' },
    { icon: Heart, label: 'Happy Couples', count: '500+', color: 'text-pink-600' },
    { icon: Camera, label: 'Memories Created', count: '1000+', color: 'text-rose-600' },
  ];

  const featuredVendors = [
    {
      id: 1,
      name: 'Elegant Events Co.',
      category: 'Wedding Planner',
      city: 'Alexandria',
      image: 'https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=400&h=250&fit=crop',
      isFavorite: false
    },
    {
      id: 2,
      name: 'Bloom & Blossom',
      category: 'Florist',
      city: 'Alexandria',
      image: 'https://images.unsplash.com/photo-1500673922987-e212871fec22?w=400&h=250&fit=crop',
      isFavorite: true
    },
    {
      id: 3,
      name: 'Perfect Shots Studio',
      category: 'Photographer',
      city: 'Alexandria',
      image: 'https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?w=400&h=250&fit=crop',
      isFavorite: false
    }
  ];

  const toggleFavorite = (vendorId: number) => {
    console.log('Toggle favorite for vendor:', vendorId);
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-8 space-y-8">
        {/* Header */}
        <div className="text-center mb-8 floral-border">
          <div className="flex justify-center items-center gap-3 mb-6 wedding-animation">
            <img 
              src="/lovable-uploads/b612e1f4-7718-472a-8702-9ffa932b7195.png" 
              alt="Zaffa"
              className="w-24 h-24 object-contain romantic-glow"
            />
            <span className="text-3xl font-bold text-gray-900">Zaffa AI</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Wedding Journey Starts Here</h1>
          <p className="text-gray-700 mb-4">Discover amazing vendors and plan your perfect day</p>
          <div className="flex justify-center gap-2 text-2xl">
            <span className="sparkle-animation">✨</span>
            <span className="sparkle-animation" style={{animationDelay: '0.5s'}}>💕</span>
            <span className="sparkle-animation" style={{animationDelay: '1s'}}>✨</span>
          </div>
        </div>

        {/* Wedding Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {weddingStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="wedding-section rounded-xl p-6 text-center">
                <Icon className={`w-8 h-8 ${stat.color} mx-auto mb-3`} />
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.count}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Wishlist - Coming Soon */}
        {showWishlist && (
          <div className="wedding-section p-8 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200 relative rounded-xl">
            <button
              onClick={() => setShowWishlist(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={16} />
            </button>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Gift className="w-8 h-8 text-purple-500 sparkle-animation" />
                <h3 className="text-2xl font-semibold text-gray-900">Wishlist</h3>
              </div>
              <Badge variant="secondary" className="bg-purple-100 text-purple-700 border-purple-200 px-3 py-1">
                Coming Soon
              </Badge>
            </div>
            <p className="text-gray-700 mb-4 text-lg leading-relaxed">
              Create a wishlist of wedding items you need - shoes, jewelry, accessories, and more. 
              Share it with friends and family who can mark items as gifted to avoid duplicates.
            </p>
            <div className="flex items-center gap-2 text-purple-600">
              <Flower className="w-4 h-4" />
              <span className="font-medium">Stay tuned for this exciting feature!</span>
            </div>
          </div>
        )}

        {/* Nour AI - Coming Soon */}
        {showNour && (
          <div className="wedding-section p-8 bg-gradient-to-r from-red-50 to-rose-50 border-red-200 relative rounded-xl">
            <button
              onClick={() => setShowNour(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={16} />
            </button>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Bot className="w-8 h-8 text-red-600 sparkle-animation" />
                <h3 className="text-2xl font-semibold text-gray-900">Nour – Your AI Wedding Planner</h3>
              </div>
              <Badge variant="secondary" className="bg-red-100 text-red-700 border-red-200 px-3 py-1">
                Coming Soon
              </Badge>
            </div>
            <p className="text-gray-700 mb-4 text-lg leading-relaxed">
              Coming Soon: Nour will help you plan your entire wedding and pre-wedding prep — timelines, tasks, and personal recommendations tailored to your journey.
            </p>
            <div className="flex items-center gap-2 text-red-600">
              <Sparkles className="w-4 h-4 sparkle-animation" />
              <span className="font-medium">Get ready for intelligent wedding planning assistance!</span>
            </div>
          </div>
        )}

        <div className="elegant-divider"></div>

        {/* Alexandria Banner */}
        <div className="wedding-section p-6 bg-gradient-to-r from-orange-50 to-red-50 border-red-200 rounded-xl">
          <div className="flex items-center justify-center gap-2">
            <MapPin size={20} className="text-red-600" />
            <p className="text-gray-800 text-center">
              Currently available in Alexandria — more cities coming soon
            </p>
            <span className="sparkle-animation">🌟</span>
          </div>
        </div>

        {/* Welcome Section */}
        <div className="wedding-section p-8 text-center rounded-xl romantic-glow">
          <div className="text-4xl mb-4 wedding-animation">💒</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome to Your Wedding Journey!</h2>
          <p className="text-gray-700 mb-6 max-w-md mx-auto">Discover amazing vendors and plan your perfect day with our platform</p>
          <Button 
            onClick={() => navigate('/explore')}
            className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-3 text-lg romantic-glow"
          >
            Start Exploring
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <button
                key={index}
                onClick={action.action}
                className="wedding-section p-6 flex flex-col items-center gap-4 hover:shadow-lg transition-all duration-200 rounded-xl group"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${action.color} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <span className="text-lg font-medium text-gray-800">{action.label}</span>
              </button>
            );
          })}
        </div>

        {/* Featured Vendors - Horizontal Carousel */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <h3 className="text-2xl font-semibold text-gray-900">Featured Vendors</h3>
              <span className="sparkle-animation">💎</span>
            </div>
            <Button 
              variant="ghost" 
              onClick={() => navigate('/explore')}
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              See All
            </Button>
          </div>
          
          <Carousel className="w-full">
            <CarouselContent>
              {featuredVendors.map((vendor) => (
                <CarouselItem key={vendor.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="wedding-section overflow-hidden hover:shadow-lg transition-all duration-200 relative rounded-xl group">
                    <div className="relative">
                      <img
                        src={vendor.image}
                        alt={vendor.name}
                        className="w-full h-48 object-cover cursor-pointer group-hover:scale-105 transition-transform duration-300"
                        onClick={() => navigate(`/vendor/${vendor.id}`)}
                      />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(vendor.id);
                        }}
                        className="absolute top-3 right-3 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-sm hover:bg-white transition-colors"
                      >
                        <Heart 
                          size={18} 
                          className={`${vendor.isFavorite ? 'text-red-600 fill-current' : 'text-gray-400'}`} 
                        />
                      </button>
                    </div>
                    
                    <div 
                      className="p-6 cursor-pointer"
                      onClick={() => navigate(`/vendor/${vendor.id}`)}
                    >
                      <h4 className="text-xl font-semibold text-gray-900 mb-2">{vendor.name}</h4>
                      <p className="text-red-600 font-medium mb-2">{vendor.category}</p>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin size={16} />
                        {vendor.city}
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>

        {/* Planning Tip */}
        <div className="wedding-section p-8 bg-gradient-to-r from-orange-50 to-red-50 border-red-200 relative rounded-xl">
          <div className="absolute top-4 right-4 text-2xl sparkle-animation">🌺</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <span className="sparkle-animation">💡</span>
            Planning Tip
          </h3>
          <p className="text-gray-700 text-lg">
            Start booking your venue and photographer first - they tend to fill up quickly, especially during peak wedding season!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
