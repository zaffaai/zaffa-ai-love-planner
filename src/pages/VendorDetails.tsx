
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Heart, Star, MapPin, Phone, Globe, Instagram, Facebook } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import { useToast } from '@/hooks/use-toast';

const VendorDetails = () => {
  const { id } = useParams();
  const [isFavorite, setIsFavorite] = useState(false);
  const { toast } = useToast();

  // Mock vendor data - in a real app, this would be fetched based on the ID
  const vendor = {
    id: 1,
    name: 'Elegant Events Co.',
    category: 'Wedding Planner',
    city: 'New York',
    rating: 4.9,
    reviews: 125,
    phone: '+1 (555) 123-4567',
    website: 'www.elegantevents.com',
    instagram: '@elegantevents',
    facebook: 'eleganteventsco',
    description: 'We specialize in creating unforgettable wedding experiences that reflect your unique love story. With over 10 years of experience, we handle every detail so you can focus on enjoying your special day.',
    images: [
      'https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1500673922987-e212871fec22?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=400&h=300&fit=crop'
    ]
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
    toast({
      title: isFavorite ? "Removed from favorites" : "Added to favorites",
      description: isFavorite 
        ? `${vendor.name} has been removed from your favorites`
        : `${vendor.name} has been added to your favorites`,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-50">
      <Header 
        title={vendor.name} 
        showBack 
        rightElement={
          <button
            onClick={toggleFavorite}
            className="p-2 rounded-full hover:bg-pink-50 transition-colors"
          >
            <Heart 
              size={24} 
              className={`${isFavorite ? 'text-rose-500 fill-current' : 'text-gray-400'}`} 
            />
          </button>
        }
      />
      
      <div className="max-w-md mx-auto">
        {/* Image Gallery */}
        <div className="grid grid-cols-2 gap-1">
          {vendor.images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`${vendor.name} ${index + 1}`}
              className={`object-cover ${index === 0 ? 'col-span-2 h-64' : 'h-32'}`}
            />
          ))}
        </div>

        <div className="px-4 py-6 space-y-6">
          {/* Basic Info */}
          <div className="wedding-card p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-800 mb-1">{vendor.name}</h1>
                <p className="text-rose-500 font-medium">{vendor.category}</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 mb-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{vendor.rating}</span>
                </div>
                <p className="text-sm text-gray-600">{vendor.reviews} reviews</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-gray-600 mb-4">
              <MapPin size={16} />
              <span>{vendor.city}</span>
            </div>

            <p className="text-gray-700 leading-relaxed">{vendor.description}</p>
          </div>

          {/* Contact Information */}
          <div className="wedding-card p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Contact Information</h3>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
                  <Phone size={18} className="text-rose-500" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">Phone</p>
                  <a href={`tel:${vendor.phone}`} className="text-rose-500 hover:text-rose-600">
                    {vendor.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
                  <Globe size={18} className="text-rose-500" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">Website</p>
                  <a 
                    href={`https://${vendor.website}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-rose-500 hover:text-rose-600"
                  >
                    {vendor.website}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
                  <Instagram size={18} className="text-rose-500" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">Instagram</p>
                  <a 
                    href={`https://instagram.com/${vendor.instagram.replace('@', '')}`}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-rose-500 hover:text-rose-600"
                  >
                    {vendor.instagram}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
                  <Facebook size={18} className="text-rose-500" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">Facebook</p>
                  <a 
                    href={`https://facebook.com/${vendor.facebook}`}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-rose-500 hover:text-rose-600"
                  >
                    {vendor.facebook}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              onClick={toggleFavorite}
              variant={isFavorite ? "default" : "outline"}
              className={`flex-1 ${
                isFavorite 
                  ? 'bg-rose-500 hover:bg-rose-600 text-white' 
                  : 'border-rose-200 hover:border-rose-300 hover:bg-rose-50 text-rose-600'
              }`}
            >
              <Heart size={18} className={`mr-2 ${isFavorite ? 'fill-current' : ''}`} />
              {isFavorite ? 'Favorited' : 'Add to Favorites'}
            </Button>
            
            <Button
              onClick={() => window.open(`tel:${vendor.phone}`, '_self')}
              className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-8"
            >
              <Phone size={18} className="mr-2" />
              Call
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorDetails;
