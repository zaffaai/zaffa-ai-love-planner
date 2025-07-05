
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, MapPin, Heart, Plus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import SuggestVendorModal from '@/components/SuggestVendorModal';

const Explore = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showSuggestModal, setShowSuggestModal] = useState(false);
  const navigate = useNavigate();

  // Mock user state - in real app, this would come from auth context
  const isLoggedIn = true;

  const categories = ['All', 'Wedding Planner', 'Photographer', 'Makeup Artist', 'Florist', 'Caterer', 'DJ', 'Venue', 'Bridal Shop'];

  const [vendors, setVendors] = useState([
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
    },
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
    },
    {
      id: 7,
      name: 'Yasmin Flowers',
      category: 'Florist',
      city: 'Alexandria',
      image: 'https://images.unsplash.com/photo-1463254465400-8c8cd5a3a8b5?w=400&h=250&fit=crop',
      isFavorite: false
    },
    {
      id: 8,
      name: 'Ahmad Catering',
      category: 'Caterer',
      city: 'Alexandria',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=250&fit=crop',
      isFavorite: false
    }
  ]);

  const toggleFavorite = (vendorId: number) => {
    if (!isLoggedIn) {
      // In real app, this would trigger guest prompt
      return;
    }

    setVendors(vendors.map(vendor => 
      vendor.id === vendorId 
        ? { ...vendor, isFavorite: !vendor.isFavorite }
        : vendor
    ));
  };

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vendor.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || vendor.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Explore Vendors</h1>
            <p className="text-gray-600 text-lg">Discover amazing wedding vendors in your area</p>
          </div>
          
          {/* Suggest Vendor Button */}
          <Button
            onClick={() => setShowSuggestModal(true)}
            className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-6 py-3"
          >
            <Plus size={20} className="mr-2" />
            Suggest a Vendor
          </Button>
        </div>

        {/* Alexandria Banner */}
        <div className="wedding-card p-6 bg-gradient-to-r from-red-50 to-pink-50 border-red-200 mb-8">
          <div className="flex items-center justify-center gap-2">
            <MapPin size={20} className="text-red-600" />
            <p className="text-gray-700 text-center text-lg">
              Currently available in Alexandria — more cities coming soon
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {/* Search and Filters */}
          <div className="wedding-card p-6">
            {/* Search Bar */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="text"
                placeholder="Search vendors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 border-pink-200 focus:border-red-400 focus:ring-red-400 text-lg py-3"
              />
            </div>

            {/* Filters */}
            <div>
              <label className="block text-lg font-medium text-gray-700 mb-4">Category</label>
              <div className="flex flex-wrap gap-3">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    onClick={() => setSelectedCategory(category)}
                    className={`${
                      selectedCategory === category
                        ? 'bg-red-600 hover:bg-red-700 text-white'
                        : 'border-pink-200 hover:border-red-300 hover:bg-red-50'
                    } px-4 py-2`}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="text-lg text-gray-600">
            Found {filteredVendors.length} vendor{filteredVendors.length !== 1 ? 's' : ''}
          </div>

          {/* Vendor Cards */}
          {filteredVendors.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVendors.map((vendor) => (
                <div 
                  key={vendor.id}
                  className="wedding-card overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-200"
                  onClick={() => navigate(`/vendor/${vendor.id}`)}
                >
                  <div className="relative">
                    <img
                      src={vendor.image}
                      alt={vendor.name}
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        // Fallback image for broken images
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=250&fit=crop';
                      }}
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
                  
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{vendor.name}</h3>
                    <p className="text-red-600 font-medium mb-3">{vendor.category}</p>
                    
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin size={16} />
                      {vendor.city}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">No vendors found</h3>
              <p className="text-gray-600 text-lg">Try adjusting your search criteria</p>
            </div>
          )}
        </div>
      </div>

      {/* Suggest Vendor Modal */}
      <SuggestVendorModal 
        isOpen={showSuggestModal} 
        onClose={() => setShowSuggestModal(false)} 
      />
    </div>
  );
};

export default Explore;
