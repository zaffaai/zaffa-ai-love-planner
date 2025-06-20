
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Heart, MapPin, Phone, Globe, Instagram, Facebook, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Header from '@/components/Header';
import { useToast } from '@/hooks/use-toast';

const VendorDetails = () => {
  const { id } = useParams();
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { toast } = useToast();

  // Mock vendor data - in a real app, this would be fetched based on the ID
  const vendor = {
    id: 1,
    name: 'Elegant Events Co.',
    category: 'Wedding Planner',
    city: 'Alexandria',
    phone: '+1 (555) 123-4567',
    website: 'www.elegantevents.com',
    instagram: '@elegantevents',
    facebook: 'eleganteventsco',
    profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b332c3-4x?w=300&h=300&fit=crop&crop=face',
    description: 'We specialize in creating unforgettable wedding experiences that reflect your unique love story. With over 10 years of experience, we handle every detail so you can focus on enjoying your special day.',
    images: [
      'https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1500673922987-e212871fec22?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=600&h=400&fit=crop'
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

  const openImageModal = (image: string) => {
    setSelectedImage(image);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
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
      
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Profile & Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Picture */}
            <div className="wedding-card p-6 text-center">
              <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-rose-100">
                <img
                  src={vendor.profileImage}
                  alt={vendor.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">{vendor.name}</h1>
              <p className="text-rose-500 font-medium mb-2">{vendor.category}</p>
              <div className="flex items-center justify-center gap-2 text-gray-600">
                <MapPin size={16} />
                <span>{vendor.city}</span>
              </div>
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
                    <p className="text-gray-600">{vendor.phone}</p>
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

            {/* Favorite Button */}
            <Button
              onClick={toggleFavorite}
              variant={isFavorite ? "default" : "outline"}
              className={`w-full ${
                isFavorite 
                  ? 'bg-rose-500 hover:bg-rose-600 text-white' 
                  : 'border-rose-200 hover:border-rose-300 hover:bg-rose-50 text-rose-600'
              }`}
            >
              <Heart size={18} className={`mr-2 ${isFavorite ? 'fill-current' : ''}`} />
              {isFavorite ? 'Favorited' : 'Add to Favorites'}
            </Button>
          </div>

          {/* Right Column - Description & Gallery */}
          <div className="lg:col-span-2 space-y-6">
            {/* Description */}
            <div className="wedding-card p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">About</h3>
              <p className="text-gray-700 leading-relaxed">{vendor.description}</p>
            </div>

            {/* Photo Gallery */}
            <div className="wedding-card p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Gallery</h3>
              <Carousel className="w-full">
                <CarouselContent>
                  {vendor.images.map((image, index) => (
                    <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                      <div className="p-1">
                        <img
                          src={image}
                          alt={`${vendor.name} gallery ${index + 1}`}
                          className="w-full h-48 object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                          onClick={() => openImageModal(image)}
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={closeImageModal}
        >
          <div className="relative max-w-4xl max-h-full">
            <img
              src={selectedImage}
              alt="Full size"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <button
              onClick={closeImageModal}
              className="absolute top-4 right-4 text-white bg-black bg-opacity-50 rounded-full p-2 hover:bg-opacity-75 transition-colors"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VendorDetails;
