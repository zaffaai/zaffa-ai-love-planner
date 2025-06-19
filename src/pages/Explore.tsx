
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, MapPin, Star, Heart } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';

const Explore = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCity, setSelectedCity] = useState('All');
  const navigate = useNavigate();

  const categories = ['All', 'Wedding Planner', 'Photographer', 'Florist', 'Caterer', 'DJ', 'Venue'];
  const cities = ['All', 'New York', 'Los Angeles', 'Chicago', 'Miami', 'San Francisco'];

  const vendors = [
    {
      id: 1,
      name: 'Elegant Events Co.',
      category: 'Wedding Planner',
      city: 'New York',
      rating: 4.9,
      reviews: 125,
      image: 'https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=400&h=250&fit=crop',
      isFavorite: false
    },
    {
      id: 2,
      name: 'Bloom & Blossom',
      category: 'Florist',
      city: 'Los Angeles',
      rating: 4.8,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1500673922987-e212871fec22?w=400&h=250&fit=crop',
      isFavorite: true
    },
    {
      id: 3,
      name: 'Perfect Shots Studio',
      category: 'Photographer',
      city: 'Chicago',
      rating: 4.7,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?w=400&h=250&fit=crop',
      isFavorite: false
    },
    {
      id: 4,
      name: 'Gourmet Delights',
      category: 'Caterer',
      city: 'Miami',
      rating: 4.9,
      reviews: 203,
      image: 'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=400&h=250&fit=crop',
      isFavorite: false
    }
  ];

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vendor.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || vendor.category === selectedCategory;
    const matchesCity = selectedCity === 'All' || vendor.city === selectedCity;
    
    return matchesSearch && matchesCategory && matchesCity;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-50">
      <Header title="Explore Vendors" />
      
      <div className="px-4 py-6 max-w-md mx-auto space-y-6">
        {/* Search Bar */}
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

        {/* Filters */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={`whitespace-nowrap ${
                    selectedCategory === category
                      ? 'bg-rose-500 hover:bg-rose-600 text-white'
                      : 'border-pink-200 hover:border-rose-300 hover:bg-rose-50'
                  }`}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {cities.map((city) => (
                <Button
                  key={city}
                  variant={selectedCity === city ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCity(city)}
                  className={`whitespace-nowrap ${
                    selectedCity === city
                      ? 'bg-rose-500 hover:bg-rose-600 text-white'
                      : 'border-pink-200 hover:border-rose-300 hover:bg-rose-50'
                  }`}
                >
                  {city}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="text-sm text-gray-600">
          Found {filteredVendors.length} vendor{filteredVendors.length !== 1 ? 's' : ''}
        </div>

        {/* Vendor Cards */}
        <div className="space-y-4">
          {filteredVendors.map((vendor) => (
            <div 
              key={vendor.id}
              className="wedding-card overflow-hidden cursor-pointer"
              onClick={() => navigate(`/vendor/${vendor.id}`)}
            >
              <div className="relative">
                <img
                  src={vendor.image}
                  alt={vendor.name}
                  className="w-full h-48 object-cover"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    // Toggle favorite functionality would go here
                  }}
                  className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow-sm hover:bg-white transition-colors"
                >
                  <Heart 
                    size={16} 
                    className={`${vendor.isFavorite ? 'text-rose-500 fill-current' : 'text-gray-400'}`} 
                  />
                </button>
              </div>
              
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-1">{vendor.name}</h3>
                <p className="text-sm text-rose-500 mb-2">{vendor.category}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <MapPin size={14} />
                    {vendor.city}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star size={14} className="fill-yellow-400 text-yellow-400" />
                    {vendor.rating} ({vendor.reviews})
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredVendors.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">No vendors found</h3>
            <p className="text-gray-600">Try adjusting your search criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Explore;
