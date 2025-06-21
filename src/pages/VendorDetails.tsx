
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Heart, MapPin, Phone, Globe, Instagram, Facebook, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import ImageLightbox from '@/components/ImageLightbox';
import VendorEndorsement from '@/components/VendorEndorsement';

const VendorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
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
    description: 'We specialize in creating unforgettable wedding experiences that reflect your unique love story. With over 10 years of experience, we handle every detail so you can focus on enjoying your special day.',
    profileImage: 'https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1500673922987-e212871fec22?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop'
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

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % vendor.images.length);
  };

  const previousImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + vendor.images.length) % vendor.images.length);
  };

  const displayImages = vendor.images.slice(0, 6);
  const remainingImagesCount = vendor.images.length - 6;

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-full hover:bg-pink-50 transition-colors"
            >
              <ArrowLeft size={24} className="text-gray-600" />
            </button>
            <h1 className="text-3xl font-bold text-gray-800">{vendor.name}</h1>
          </div>
          
          <button
            onClick={toggleFavorite}
            className="p-3 rounded-full hover:bg-pink-50 transition-colors"
          >
            <Heart 
              size={28} 
              className={`${isFavorite ? 'text-red-600 fill-current' : 'text-gray-400'}`} 
            />
          </button>
        </div>

        <div className="space-y-8">
          {/* Profile Image */}
          <div className="text-center">
            <img
              src={vendor.profileImage}
              alt={`${vendor.name} profile`}
              className="w-48 h-48 rounded-full object-cover mx-auto cursor-pointer hover:opacity-80 transition-opacity shadow-lg"
              onClick={() => openLightbox(0)}
            />
          </div>

          {/* Basic Info */}
          <div className="wedding-card p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{vendor.name}</h2>
            <p className="text-red-600 font-medium text-xl mb-4">{vendor.category}</p>
            <div className="flex items-center justify-center gap-2 text-gray-600 mb-6">
              <MapPin size={20} />
              <span className="text-lg">{vendor.city}</span>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg max-w-2xl mx-auto">{vendor.description}</p>
          </div>

          {/* Vendor Endorsement */}
          <VendorEndorsement vendorId={vendor.id} vendorName={vendor.name} />

          {/* Gallery */}
          <div className="wedding-card p-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">Gallery</h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {displayImages.map((image, index) => (
                <div key={index} className="relative">
                  <img
                    src={image}
                    alt={`${vendor.name} gallery ${index + 1}`}
                    className={`w-full h-48 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity shadow-sm ${
                      index === 5 && remainingImagesCount > 0 ? 'filter blur-sm' : ''
                    }`}
                    onClick={() => openLightbox(index)}
                  />
                  {index === 5 && remainingImagesCount > 0 && (
                    <div 
                      className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center cursor-pointer"
                      onClick={() => openLightbox(index)}
                    >
                      <span className="text-white text-2xl font-bold">
                        +{remainingImagesCount}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Contact Information */}
          <div className="wedding-card p-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">Contact Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <Phone size={20} className="text-red-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-800 text-lg">Phone</p>
                  <a href={`tel:${vendor.phone}`} className="text-red-600 hover:text-red-700 text-lg">
                    {vendor.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <Globe size={20} className="text-red-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-800 text-lg">Website</p>
                  <a 
                    href={`https://${vendor.website}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-red-600 hover:text-red-700 text-lg"
                  >
                    {vendor.website}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <Instagram size={20} className="text-red-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-800 text-lg">Instagram</p>
                  <a 
                    href={`https://instagram.com/${vendor.instagram.replace('@', '')}`}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-red-600 hover:text-red-700 text-lg"
                  >
                    {vendor.instagram}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <Facebook size={20} className="text-red-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-800 text-lg">Facebook</p>
                  <a 
                    href={`https://facebook.com/${vendor.facebook}`}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-red-600 hover:text-red-700 text-lg"
                  >
                    {vendor.facebook}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="flex justify-center">
            <Button
              onClick={toggleFavorite}
              variant={isFavorite ? "default" : "outline"}
              className={`px-8 py-3 text-lg ${
                isFavorite 
                  ? 'bg-red-600 hover:bg-red-700 text-white' 
                  : 'border-red-200 hover:border-red-300 hover:bg-red-50 text-red-600'
              }`}
            >
              <Heart size={20} className={`mr-2 ${isFavorite ? 'fill-current' : ''}`} />
              {isFavorite ? 'Favorited' : 'Add to Favorites'}
            </Button>
          </div>
        </div>
      </div>

      {/* Image Lightbox */}
      <ImageLightbox
        images={vendor.images}
        currentIndex={currentImageIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={nextImage}
        onPrevious={previousImage}
      />
    </div>
  );
};

export default VendorDetails;
