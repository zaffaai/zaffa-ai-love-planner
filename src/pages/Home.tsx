
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, MapPin, Gift, Heart, Bot, Sparkles, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const Home = () => {
  const navigate = useNavigate();
  const [showWishlist, setShowWishlist] = useState(true);
  const [showNour, setShowNour] = useState(true);
  const [registrySearch, setRegistrySearch] = useState('');

  // Mock user state - in real app, this would come from auth context
  const isLoggedIn = true;

  const quickActions = [
    { icon: Search, label: 'Find Vendors', action: () => navigate('/explore') },
    { icon: Heart, label: 'Favorites', action: () => navigate('/favorites') },
    { icon: Calendar, label: 'To-Do List', action: () => navigate('/todo') },
  ];

  const featuredVendors = [
    {
      id: 1,
      name: 'Sara Glam Studio',
      category: 'Makeup Artist',
      city: 'Alexandria',
      image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=250&fit=crop',
      isFavorite: false
    },
    {
      id: 2,
      name: 'Lens by Nour',
      category: 'Photographer',
      city: 'Alexandria',
      image: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=400&h=250&fit=crop',
      isFavorite: true
    },
    {
      id: 3,
      name: 'ElBostan Events',
      category: 'Wedding Planner',
      city: 'Alexandria',
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=250&fit=crop',
      isFavorite: false
    }
  ];

  const recentlyAddedVendors = [
    {
      id: 4,
      name: 'Zeinab Bridal',
      category: 'Bridal Shop',
      city: 'Alexandria',
      image: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=400&h=250&fit=crop',
      isFavorite: false
    },
    {
      id: 5,
      name: 'Studio Shady',
      category: 'Photographer',
      city: 'Alexandria',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&h=250&fit=crop',
      isFavorite: false
    },
    {
      id: 6,
      name: 'Fouad Lighting',
      category: 'Lighting & Decor',
      city: 'Alexandria',
      image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400&h=250&fit=crop',
      isFavorite: true
    }
  ];

  const [vendors, setVendors] = useState([...featuredVendors]);
  const [recentVendors, setRecentVendors] = useState([...recentlyAddedVendors]);

  const toggleFavorite = (vendorId: number, isRecent = false) => {
    if (!isLoggedIn) {
      // In real app, this would trigger guest prompt
      return;
    }

    if (isRecent) {
      setRecentVendors(recentVendors.map(vendor => 
        vendor.id === vendorId 
          ? { ...vendor, isFavorite: !vendor.isFavorite }
          : vendor
      ));
    } else {
      setVendors(vendors.map(vendor => 
        vendor.id === vendorId 
          ? { ...vendor, isFavorite: !vendor.isFavorite }
          : vendor
      ));
    }
  };

  const handleRegistrySearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (registrySearch.trim()) {
      navigate(`/wishlist/shared/${registrySearch.trim()}`);
      setRegistrySearch('');
    }
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-8 space-y-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center items-center gap-3 mb-6">
            <img 
              src="/lovable-uploads/b612e1f4-7718-472a-8702-9ffa932b7195.png" 
              alt="Zaffa"
              className="w-24 h-24 object-contain"
            />
            <span className="text-3xl font-bold text-gray-900">Zaffa AI</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Wedding Journey Starts Here</h1>
          <p className="text-gray-700">Discover amazing vendors and plan your perfect day</p>
        </div>

        {/* Wishlist - Coming Soon */}
        {showWishlist && (
          <div className="wedding-card p-8 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200 relative">
            <button
              onClick={() => setShowWishlist(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={16} />
            </button>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Gift className="w-8 h-8 text-purple-500" />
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
              <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
              <span className="font-medium">Stay tuned for this exciting feature!</span>
            </div>
          </div>
        )}

        {/* Nour AI - Coming Soon */}
        {showNour && (
          <div className="wedding-card p-8 bg-gradient-to-r from-red-50 to-rose-50 border-red-200 relative">
            <button
              onClick={() => setShowNour(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={16} />
            </button>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Bot className="w-8 h-8 text-red-600" />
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
              <Sparkles className="w-4 h-4" />
              <span className="font-medium">Get ready for intelligent wedding planning assistance!</span>
            </div>
          </div>
        )}

        {/* Alexandria Banner */}
        <div className="wedding-card p-6 bg-gradient-to-r from-orange-50 to-red-50 border-red-200">
          <div className="flex items-center justify-center gap-2">
            <MapPin size={20} className="text-red-600" />
            <p className="text-gray-800 text-center">
              Currently available in Alexandria — more cities coming soon
            </p>
          </div>
        </div>

        {/* Registry Search Section */}
        <div className="wedding-card p-8 text-center bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
          <div className="max-w-md mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Find a Gift Registry</h2>
            <p className="text-gray-700 mb-6">Search for a wedding gift registry using the unique registry ID</p>
            <form onSubmit={handleRegistrySearch} className="space-y-4">
              <Input
                value={registrySearch}
                onChange={(e) => setRegistrySearch(e.target.value)}
                placeholder="Enter Registry ID (e.g., #ZAF-4832)"
                className="w-full border-blue-200 focus:border-blue-400 focus:ring-blue-400 text-center"
              />
              <Button 
                type="submit"
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 text-lg w-full"
              >
                <Search className="w-5 h-5 mr-2" />
                Search Registry
              </Button>
            </form>
          </div>
        </div>

        {/* Welcome Section */}
        <div className="wedding-card p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome to Your Wedding Journey!</h2>
          <p className="text-gray-700 mb-6 max-w-md mx-auto">Discover amazing vendors and plan your perfect day with our platform</p>
          <Button 
            onClick={() => navigate('/explore')}
            className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-3 text-lg"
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
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                  <Icon className="w-8 h-8 text-red-600" />
                </div>
                <span className="text-lg font-medium text-gray-800">{action.label}</span>
              </button>
            );
          })}
        </div>

        {/* Featured Vendors - Horizontal Carousel */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-semibold text-gray-900">Featured Vendors</h3>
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
              {vendors.map((vendor) => (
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

        {/* Recently Added Vendors */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-semibold text-gray-900">Recently Added Vendors</h3>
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
              {recentVendors.map((vendor) => (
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
                          toggleFavorite(vendor.id, true);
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
        <div className="wedding-card p-8 bg-gradient-to-r from-orange-50 to-red-50 border-red-200">
          <h3 className="text-xl font-semibold text-gray-900 mb-3">💡 Planning Tip</h3>
          <p className="text-gray-700 text-lg">
            Start booking your venue and photographer first - they tend to fill up quickly, especially during peak wedding season!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
