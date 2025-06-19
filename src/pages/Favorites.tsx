
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, MapPin, Star, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import { useToast } from '@/hooks/use-toast';

const Favorites = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [favorites, setFavorites] = useState([
    {
      id: 2,
      name: 'Bloom & Blossom',
      category: 'Florist',
      city: 'Los Angeles',
      rating: 4.8,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1500673922987-e212871fec22?w=400&h=250&fit=crop'
    },
    {
      id: 1,
      name: 'Elegant Events Co.',
      category: 'Wedding Planner',
      city: 'New York',
      rating: 4.9,
      reviews: 125,
      image: 'https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=400&h=250&fit=crop'
    }
  ]);

  const removeFavorite = (vendorId: number, vendorName: string) => {
    setFavorites(favorites.filter(vendor => vendor.id !== vendorId));
    toast({
      title: "Removed from favorites",
      description: `${vendorName} has been removed from your favorites`,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-50">
      <Header title="Favorites" />
      
      <div className="px-4 py-6 max-w-md mx-auto">
        {favorites.length > 0 ? (
          <div className="space-y-4">
            <p className="text-sm text-gray-600 mb-6">
              You have {favorites.length} favorite vendor{favorites.length !== 1 ? 's' : ''}
            </p>
            
            {favorites.map((vendor) => (
              <div key={vendor.id} className="wedding-card overflow-hidden">
                <div className="flex gap-4 p-4">
                  <img
                    src={vendor.image}
                    alt={vendor.name}
                    className="w-20 h-20 rounded-lg object-cover cursor-pointer"
                    onClick={() => navigate(`/vendor/${vendor.id}`)}
                  />
                  
                  <div className="flex-1 min-w-0">
                    <div 
                      className="cursor-pointer"
                      onClick={() => navigate(`/vendor/${vendor.id}`)}
                    >
                      <h3 className="font-semibold text-gray-800 mb-1 truncate">{vendor.name}</h3>
                      <p className="text-sm text-rose-500 mb-2">{vendor.category}</p>
                      
                      <div className="flex items-center gap-4 text-xs text-gray-600 mb-3">
                        <div className="flex items-center gap-1">
                          <MapPin size={12} />
                          {vendor.city}
                        </div>
                        <div className="flex items-center gap-1">
                          <Star size={12} className="fill-yellow-400 text-yellow-400" />
                          {vendor.rating} ({vendor.reviews})
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => navigate(`/vendor/${vendor.id}`)}
                        className="flex-1 bg-rose-500 hover:bg-rose-600 text-white text-xs py-1 h-8"
                      >
                        View Details
                      </Button>
                      
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => removeFavorite(vendor.id, vendor.name)}
                        className="border-red-200 hover:border-red-300 hover:bg-red-50 text-red-600 text-xs py-1 h-8 px-3"
                      >
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-12 h-12 text-rose-300" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No favorites yet</h3>
            <p className="text-gray-600 mb-6">
              Start exploring vendors and add your favorites here!
            </p>
            <Button 
              onClick={() => navigate('/explore')}
              className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-8"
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
