
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, MapPin, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const Favorites = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [favorites, setFavorites] = useState([
    {
      id: 1,
      name: 'Elegant Events Co.',
      category: 'Wedding Planner',
      city: 'Alexandria',
      image: 'https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=400&h=250&fit=crop',
      favoritedDate: '2024-01-10'
    },
    {
      id: 2,
      name: 'Dream Day Planning',
      category: 'Wedding Planner',
      city: 'Alexandria',
      image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400&h=250&fit=crop',
      favoritedDate: '2024-01-18'
    },
    {
      id: 3,
      name: 'Bloom & Blossom',
      category: 'Florist',
      city: 'Alexandria',
      image: 'https://images.unsplash.com/photo-1500673922987-e212871fec22?w=400&h=250&fit=crop',
      favoritedDate: '2024-01-15'
    },
    {
      id: 4,
      name: 'Garden Rose Florals',
      category: 'Florist',
      city: 'Alexandria',
      image: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=400&h=250&fit=crop',
      favoritedDate: '2024-01-20'
    },
    {
      id: 5,
      name: 'Perfect Shots Studio',
      category: 'Photographer',
      city: 'Alexandria',
      image: 'https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?w=400&h=250&fit=crop',
      favoritedDate: '2024-01-12'
    },
    {
      id: 6,
      name: 'Gourmet Delights',
      category: 'Caterer',
      city: 'Alexandria',
      image: 'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=400&h=250&fit=crop',
      favoritedDate: '2024-01-08'
    },
    {
      id: 7,
      name: 'Alexandria Grand Ballroom',
      category: 'Venue',
      city: 'Alexandria',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=250&fit=crop',
      favoritedDate: '2024-01-05'
    }
  ]);

  const removeFavorite = (vendorId: number, vendorName: string) => {
    setFavorites(favorites.filter(vendor => vendor.id !== vendorId));
    toast({
      title: "Removed from favorites",
      description: `${vendorName} has been removed from your favorites`,
    });
  };

  // Group favorites by category and sort by date
  const categorizedFavorites = favorites.reduce((acc, vendor) => {
    if (!acc[vendor.category]) {
      acc[vendor.category] = [];
    }
    acc[vendor.category].push(vendor);
    return acc;
  }, {} as Record<string, typeof favorites>);

  // Sort vendors within each category by favorited date (most recent first)
  Object.keys(categorizedFavorites).forEach(category => {
    categorizedFavorites[category].sort((a, b) => 
      new Date(b.favoritedDate).getTime() - new Date(a.favoritedDate).getTime()
    );
  });

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Favorites</h1>
          <p className="text-gray-600 text-lg">
            You have {favorites.length} favorite vendor{favorites.length !== 1 ? 's' : ''}
          </p>
        </div>
        
        {favorites.length > 0 ? (
          <div className="space-y-8">
            {Object.entries(categorizedFavorites).map(([category, vendors]) => (
              <div key={category}>
                <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
                  <Heart className="w-6 h-6 text-rose-500" />
                  {category}
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {vendors.map((vendor) => (
                    <div key={vendor.id} className="wedding-card overflow-hidden hover:shadow-lg transition-all duration-200">
                      <div className="relative">
                        <img
                          src={vendor.image}
                          alt={vendor.name}
                          className="w-full h-48 object-cover cursor-pointer hover:opacity-80 transition-opacity"
                          onClick={() => navigate(`/vendor/${vendor.id}`)}
                        />
                      </div>
                      
                      <div className="p-6">
                        <div 
                          className="cursor-pointer mb-4"
                          onClick={() => navigate(`/vendor/${vendor.id}`)}
                        >
                          <h3 className="text-xl font-semibold text-gray-800 mb-2">{vendor.name}</h3>
                          <p className="text-rose-500 font-medium mb-3">{vendor.category}</p>
                          
                          <div className="flex items-center gap-2 text-gray-600 mb-4">
                            <MapPin size={16} />
                            {vendor.city}
                          </div>
                        </div>
                        
                        <div className="flex gap-3">
                          <Button
                            onClick={() => navigate(`/vendor/${vendor.id}`)}
                            className="flex-1 bg-rose-500 hover:bg-rose-600 text-white"
                          >
                            View Details
                          </Button>
                          
                          <Button
                            variant="outline"
                            onClick={() => removeFavorite(vendor.id, vendor.name)}
                            className="border-red-200 hover:border-red-300 hover:bg-red-50 text-red-600 px-4"
                          >
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-32 h-32 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <Heart className="w-16 h-16 text-rose-300" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">No favorites yet</h3>
            <p className="text-gray-600 mb-8 text-lg">
              Start exploring vendors and add your favorites here!
            </p>
            <Button 
              onClick={() => navigate('/explore')}
              className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-8 py-3 text-lg"
            >
              Explore Vendors
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
