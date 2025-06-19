
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, MapPin, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';

const Home = () => {
  const navigate = useNavigate();

  const quickActions = [
    { icon: Search, label: 'Find Vendors', action: () => navigate('/explore') },
    { 
      icon: () => (
        <img 
          src="/lovable-uploads/1154e9d8-a4c1-4793-82df-8ec23c6b5cab.png" 
          alt="Favorites"
          className="w-6 h-6 object-contain"
        />
      ), 
      label: 'Favorites', 
      action: () => navigate('/favorites') 
    },
    { icon: Calendar, label: 'To-Do List', action: () => navigate('/todo') },
  ];

  const featuredVendors = [
    {
      id: 1,
      name: 'Elegant Events Co.',
      category: 'Wedding Planner',
      city: 'New York',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=400&h=250&fit=crop'
    },
    {
      id: 2,
      name: 'Bloom & Blossom',
      category: 'Florist',
      city: 'Los Angeles',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1500673922987-e212871fec22?w=400&h=250&fit=crop'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-50">
      <Header title="Zaffa AI" />
      
      <div className="px-4 py-6 max-w-md mx-auto space-y-6">
        {/* Welcome Section */}
        <div className="wedding-card p-6 text-center">
          <div className="flex justify-center mb-4">
            <img 
              src="/lovable-uploads/1154e9d8-a4c1-4793-82df-8ec23c6b5cab.png" 
              alt="Zaffa AI Logo"
              className="w-16 h-16 object-contain"
            />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome to Your Wedding Journey!</h2>
          <p className="text-gray-600 mb-4">Discover amazing vendors and plan your perfect day</p>
          <Button 
            onClick={() => navigate('/explore')}
            className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-8"
          >
            Start Exploring
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <button
                key={index}
                onClick={action.action}
                className="wedding-card p-4 flex flex-col items-center gap-2 hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center">
                  <Icon className="w-6 h-6 text-rose-500" />
                </div>
                <span className="text-sm font-medium text-gray-700">{action.label}</span>
              </button>
            );
          })}
        </div>

        {/* Featured Vendors */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Featured Vendors</h3>
            <Button 
              variant="ghost" 
              onClick={() => navigate('/explore')}
              className="text-rose-500 hover:text-rose-600 hover:bg-rose-50"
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
                    <div className="flex items-center gap-4 text-xs text-gray-600">
                      <div className="flex items-center gap-1">
                        <MapPin size={12} />
                        {vendor.city}
                      </div>
                      <div className="flex items-center gap-1">
                        <Star size={12} className="fill-yellow-400 text-yellow-400" />
                        {vendor.rating}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Planning Tip */}
        <div className="wedding-card p-6 bg-gradient-to-r from-rose-50 to-pink-50 border-rose-200">
          <h3 className="font-semibold text-gray-800 mb-2">💡 Planning Tip</h3>
          <p className="text-sm text-gray-600">
            Start booking your venue and photographer first - they tend to fill up quickly, especially during peak wedding season!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
