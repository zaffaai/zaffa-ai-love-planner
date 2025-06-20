import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, MapPin, Star, Gift, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/Header';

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
      image: 'https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=400&h=250&fit=crop'
    },
    {
      id: 2,
      name: 'Bloom & Blossom',
      category: 'Florist',
      city: 'Alexandria',
      image: 'https://images.unsplash.com/photo-1500673922987-e212871fec22?w=400&h=250&fit=crop'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-50">
      <Header title="Zaffa AI" />
      
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Alexandria Banner */}
        <div className="wedding-card p-4 bg-gradient-to-r from-rose-50 to-pink-50 border-rose-200 mb-8">
          <div className="flex items-center justify-center gap-2">
            <MapPin size={16} className="text-rose-500" />
            <p className="text-sm text-gray-700 text-center">
              Currently available in Alexandria — more cities coming soon
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Welcome & Actions */}
          <div className="lg:col-span-2 space-y-8">
            {/* Welcome Section */}
            <div className="wedding-card p-8 text-center">
              <div className="flex justify-center mb-6">
                <img 
                  src="/lovable-uploads/1154e9d8-a4c1-4793-82df-8ec23c6b5cab.png" 
                  alt="Zaffa AI Logo"
                  className="w-20 h-20 object-contain"
                />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Welcome to Your Wedding Journey!</h2>
              <p className="text-gray-600 mb-6 text-lg">Discover amazing vendors and plan your perfect day</p>
              <Button 
                onClick={() => navigate('/explore')}
                className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-8 py-3 text-lg"
              >
                Start Exploring
              </Button>
            </div>

            {/* Coming Soon - Bridal Wishlist */}
            <div className="wedding-card p-8 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Gift className="w-7 h-7 text-purple-500" />
                  <h3 className="text-xl font-semibold text-gray-800">Bridal Wishlist</h3>
                </div>
                <Badge variant="secondary" className="bg-purple-100 text-purple-700 border-purple-200">
                  Coming Soon
                </Badge>
              </div>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Create a wishlist of wedding items you need - shoes, jewelry, accessories, and more. 
                Share it with friends and family who can mark items as gifted to avoid duplicates.
              </p>
              <div className="flex items-center gap-2 text-sm text-purple-600">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span>Stay tuned for this exciting feature!</span>
              </div>
            </div>
          </div>

          {/* Right Column - Quick Actions & Featured */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Actions */}
            <div className="wedding-card p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                {quickActions.map((action, index) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={index}
                      onClick={action.action}
                      className="w-full wedding-card p-4 flex items-center gap-3 hover:shadow-md transition-all text-left"
                    >
                      <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
                        <Icon className="w-5 h-5 text-rose-500" />
                      </div>
                      <span className="font-medium text-gray-700">{action.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Featured Vendors */}
            <div className="wedding-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Featured Vendors</h3>
                <Button 
                  variant="ghost" 
                  onClick={() => navigate('/explore')}
                  className="text-rose-500 hover:text-rose-600 hover:bg-rose-50 text-sm"
                >
                  See All
                </Button>
              </div>
              
              <div className="space-y-4">
                {featuredVendors.map((vendor) => (
                  <div 
                    key={vendor.id}
                    onClick={() => navigate(`/vendor/${vendor.id}`)}
                    className="wedding-card p-4 cursor-pointer"
                  >
                    <div className="flex gap-4">
                      <img
                        src={vendor.image}
                        alt={vendor.name}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800 mb-1">{vendor.name}</h4>
                        <p className="text-sm text-rose-500 mb-1">{vendor.category}</p>
                        <div className="flex items-center gap-1 text-xs text-gray-600">
                          <MapPin size={12} />
                          {vendor.city}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Planning Tip */}
            <div className="wedding-card p-6 bg-gradient-to-r from-rose-50 to-pink-50 border-rose-200">
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                💡 Planning Tip
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Start booking your venue and photographer first - they tend to fill up quickly, especially during peak wedding season!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
