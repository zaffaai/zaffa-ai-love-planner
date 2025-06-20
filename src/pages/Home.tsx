
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, MapPin, Gift, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const Home = () => {
  const navigate = useNavigate();

  const quickActions = [
    { icon: Search, label: 'Find Vendors', action: () => navigate('/explore') },
    { icon: Heart, label: 'Favorites', action: () => navigate('/favorites') },
    { icon: Calendar, label: 'To-Do List', action: () => navigate('/todo') },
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
    // Handle favorite toggle logic here
    console.log('Toggle favorite for vendor:', vendorId);
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-8 space-y-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome to Zaffa AI</h1>
          <p className="text-gray-600">Your AI-powered wedding planning companion</p>
        </div>

        {/* Alexandria Banner */}
        <div className="wedding-card p-6 bg-gradient-to-r from-rose-50 to-pink-50 border-rose-200">
          <div className="flex items-center justify-center gap-2">
            <MapPin size={20} className="text-rose-500" />
            <p className="text-gray-700 text-center">
              Currently available in Alexandria — more cities coming soon
            </p>
          </div>
        </div>

        {/* Wishlist - Coming Soon (moved to top) */}
        <div className="wedding-card p-8 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Gift className="w-8 h-8 text-purple-500" />
              <h3 className="text-2xl font-semibold text-gray-800">Wishlist</h3>
            </div>
            <Badge variant="secondary" className="bg-purple-100 text-purple-700 border-purple-200 px-3 py-1">
              Coming Soon
            </Badge>
          </div>
          <p className="text-gray-600 mb-4 text-lg leading-relaxed">
            Create a wishlist of wedding items you need - shoes, jewelry, accessories, and more. 
            Share it with friends and family who can mark items as gifted to avoid duplicates.
          </p>
          <div className="flex items-center gap-2 text-purple-600">
            <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
            <span className="font-medium">Stay tuned for this exciting feature!</span>
          </div>
        </div>

        {/* Welcome Section */}
        <div className="wedding-card p-8 text-center">
          <div className="flex justify-center mb-6">
            <img 
              src="/lovable-uploads/1154e9d8-a4c1-4793-82df-8ec23c6b5cab.png" 
              alt="Zaffa AI Logo"
              className="w-20 h-20 object-contain"
            />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Welcome to Your Wedding Journey!</h2>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">Discover amazing vendors and plan your perfect day with our AI-powered platform</p>
          <Button 
            onClick={() => navigate('/explore')}
            className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-8 py-3 text-lg"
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
                className="wedding-card p-6 flex flex-col items-center gap-4 hover:shadow-lg transition-all duration-200"
              >
                <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center">
                  <Icon className="w-8 h-8 text-rose-500" />
                </div>
                <span className="text-lg font-medium text-gray-700">{action.label}</span>
              </button>
            );
          })}
        </div>

        {/* Featured Vendors - Horizontal Carousel */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-semibold text-gray-800">Featured Vendors</h3>
            <Button 
              variant="ghost" 
              onClick={() => navigate('/explore')}
              className="text-rose-500 hover:text-rose-600 hover:bg-rose-50"
            >
              See All
            </Button>
          </div>
          
          <Carousel className="w-full">
            <CarouselContent>
              {featuredVendors.map((vendor) => (
                <CarouselItem key={vendor.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="wedding-card overflow-hidden hover:shadow-lg transition-all duration-200 relative">
                    <div className="relative">
                      <img
                        src={vendor.image}
                        alt={vendor.name}
                        className="w-full h-48 object-cover cursor-pointer"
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
                          className={`${vendor.isFavorite ? 'text-rose-500 fill-current' : 'text-gray-400'}`} 
                        />
                      </button>
                    </div>
                    
                    <div 
                      className="p-6 cursor-pointer"
                      onClick={() => navigate(`/vendor/${vendor.id}`)}
                    >
                      <h4 className="text-xl font-semibold text-gray-800 mb-2">{vendor.name}</h4>
                      <p className="text-rose-500 font-medium mb-2">{vendor.category}</p>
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
        <div className="wedding-card p-8 bg-gradient-to-r from-rose-50 to-pink-50 border-rose-200">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">💡 Planning Tip</h3>
          <p className="text-gray-600 text-lg">
            Start booking your venue and photographer first - they tend to fill up quickly, especially during peak wedding season!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
