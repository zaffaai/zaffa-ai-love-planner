
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, MapPin, Heart } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';

const Explore = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const navigate = useNavigate();

  const categories = ['All', 'Wedding Planner', 'Photographer', 'Florist', 'Caterer', 'DJ', 'Venue'];

  const vendors = [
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
    },
    {
      id: 4,
      name: 'Gourmet Delights',
      category: 'Caterer',
      city: 'Alexandria',
      image: 'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=400&h=250&fit=crop',
      isFavorite: false
    }
  ];

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vendor.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || vendor.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-50">
      <Header title="Explore Vendors" />
      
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

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Search & Filters */}
          <div className="lg:col-span-1 space-y-6">
            {/* Search Bar */}
            <div className="wedding-card p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Search</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <Input
                  type="text"
                  placeholder="Search vendors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-pink-200 focus:border-rose-400 focus:ring-rose-400"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="wedding-card p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Category</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className={`w-full justify-start ${
                      selectedCategory === category
                        ? 'bg-rose-500 hover:bg-rose-600 text-white'
                        : 'hover:bg-rose-50 text-gray-700'
                    }`}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            {/* Results Count */}
            <div className="wedding-card p-4">
              <p className="text-sm text-gray-600 text-center">
                Found {filteredVendors.length} vendor{filteredVendors.length !== 1 ? 's' : ''}
              </p>
            </div>
          </div>

          {/* Main Content - Vendor Grid */}
          <div className="lg:col-span-3">
            {filteredVendors.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredVendors.map((vendor) => (
                  <div 
                    key={vendor.id}
                    className="wedding-card overflow-hidden cursor-pointer group"
                    onClick={() => navigate(`/vendor/${vendor.id}`)}
                  >
                    <div className="relative">
                      <img
                        src={vendor.image}
                        alt={vendor.name}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          // Toggle favorite functionality would go here
                        }}
                        className="absolute top-3 right-3 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-sm hover:bg-white transition-colors"
                      >
                        <Heart 
                          size={18} 
                          className={`${vendor.isFavorite ? 'text-rose-500 fill-current' : 'text-gray-400'}`} 
                        />
                      </button>
                    </div>
                    
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-800 mb-1">{vendor.name}</h3>
                      <p className="text-sm text-rose-500 mb-2">{vendor.category}</p>
                      
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <MapPin size={14} />
                        {vendor.city}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="wedding-card p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">No vendors found</h3>
                <p className="text-gray-600">Try adjusting your search criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explore;
