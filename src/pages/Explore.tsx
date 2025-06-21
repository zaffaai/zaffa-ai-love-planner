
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

  const categories = ['All', 'Wedding Planner', 'Photographer', 'Florist', 'Caterer', 'DJ', 'Venue'];

  const [vendors, setVendors] = useState([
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
  ]);

  const toggleFavorite = (vendorId: number) => {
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
