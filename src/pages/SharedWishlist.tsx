import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import ClaimGiftModal from '@/components/ClaimGiftModal';
import ContributeModal from '@/components/ContributeModal';
import WishlistItem from '@/components/wishlist/WishlistItem';

interface Contributor {
  id: string;
  name: string;
  message?: string;
  amount?: number;
  date: string;
  instapayUsername?: string;
}

interface GiftItem {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
  imageFile?: File;
  priority: 'Low' | 'Medium' | 'High';
  isClaimable: boolean;
  isContributable: boolean;
  isClaimed: boolean;
  isCompleted?: boolean;
  goalAmount?: number;
  currentAmount?: number;
  contributors: Contributor[];
  instapayUsername?: string;
  mobileNumber?: string;
  externalLink?: string;
  createdBy?: string;
  [key: string]: any;
}

interface WishlistOwner {
  id: string;
  name: string;
  avatar?: string;
}

// Mock data - In real app, this would come from API
const mockWishlistData = {
  id: 'demo-wishlist',
  registryId: '#ZAF-4832', // Unique registry ID
  owner: {
    id: 'user123',
    name: 'Sarah & Ahmed',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop&crop=face'
  },
  items: [
    {
      id: '1',
      name: 'KitchenAid Stand Mixer',
      description: 'A versatile and powerful mixer for all our baking needs.',
      imageUrl: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
      priority: 'High' as const,
      isClaimable: true,
      isContributable: false,
      isClaimed: false,
      instapayUsername: 'testinstapay',
      mobileNumber: '01234567890',
      contributors: [],
      externalLink: 'https://www.kitchenaid.com/mixer',
      createdBy: 'user123',
    },
    {
      id: '2',
      name: 'Luxury Bedding Set',
      description: 'High-quality sheets and duvet cover for a comfortable night\'s sleep.',
      imageUrl: 'https://images.unsplash.com/photo-1631049552240-59c37f38802b?w=400&h=300&fit=crop',
      priority: 'Medium' as const,
      isClaimable: true,
      isContributable: false,
      isClaimed: true,
      contributors: [
        { id: 'c0', name: 'Sarah Ahmed', date: '2023-08-20', message: 'Perfect for your new home!' }
      ],
      createdBy: 'user123',
    },
    {
      id: '3',
      name: 'Honeymoon Fund',
      description: 'Help us create unforgettable memories on our dream honeymoon.',
      imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=300&fit=crop',
      priority: 'High' as const,
      isClaimable: false,
      isContributable: true,
      isClaimed: false,
      goalAmount: 5000,
      currentAmount: 2750,
      contributors: [
        { id: 'c1', name: 'John Doe', amount: 500, date: '2023-08-01', message: 'Congrats!', instapayUsername: 'johndoe123' },
        { id: 'c2', name: 'Jane Smith', amount: 750, date: '2023-08-05', message: 'Best wishes!' },
        { id: 'c3', name: 'Alice Johnson', amount: 1000, date: '2023-08-10', message: 'Happy wedding!', instapayUsername: 'alice_j' },
        { id: 'c4', name: 'Bob Williams', amount: 500, date: '2023-08-15', message: 'All the best!' },
      ],
      createdBy: 'user123',
    },
  ]
};

const SharedWishlist = () => {
  const { wishlistId } = useParams();
  const [wishlistData, setWishlistData] = useState<{owner: WishlistOwner, items: GiftItem[]} | null>(null);
  const [loading, setLoading] = useState(true);
  const [isClaimGiftModalOpen, setIsClaimGiftModalOpen] = useState(false);
  const [selectedGiftItem, setSelectedGiftItem] = useState<GiftItem | null>(null);
  const [isContributeModalOpen, setIsContributeModalOpen] = useState(false);
  const { toast } = useToast();

  // Mock current user ID - In real app, this would come from auth context or be null for guests
  const currentUserId = 'guest-user'; // Different from owner to show guest view

  useEffect(() => {
    // Simulate API call to fetch wishlist data
    const fetchWishlistData = async () => {
      setLoading(true);
      try {
        // In real app, fetch data from API using wishlistId
        // const response = await api.getSharedWishlist(wishlistId);
        
        // For now, simulate delay and use mock data
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Handle both direct ID and registry ID searches
        if (wishlistId === 'demo-wishlist' || wishlistId === 'shared' || wishlistId === '#ZAF-4832' || wishlistId === 'ZAF-4832') {
          setWishlistData(mockWishlistData);
        } else {
          // Handle case where wishlist doesn't exist
          setWishlistData(null);
        }
      } catch (error) {
        console.error('Error fetching wishlist:', error);
        setWishlistData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchWishlistData();
  }, [wishlistId]);

  const handleClaimGift = (item: GiftItem) => {
    setSelectedGiftItem(item);
    setIsClaimGiftModalOpen(true);
  };

  const handleContribute = (item: GiftItem) => {
    setSelectedGiftItem(item);
    setIsContributeModalOpen(true);
  };

  const handleConfirmClaim = (itemId: string, claimerName: string, message?: string) => {
    if (!wishlistData) return;
    
    const updatedItems = wishlistData.items.map(item =>
      item.id === itemId ? { ...item, isClaimed: true } : item
    );
    
    setWishlistData({
      ...wishlistData,
      items: updatedItems
    });
    
    toast({
      title: 'Thank You!',
      description: `Gift claimed by ${claimerName}. The couple will be notified.`
    });
  };

  const handleContributeSubmit = (itemId: string, contributorName: string, amount: number, message?: string, instapayUsername?: string) => {
    if (!wishlistData) return;
    
    const now = new Date();
    const dateString = now.toISOString().split('T')[0];

    const updatedItems = wishlistData.items.map(item => {
      if (item.id === itemId) {
        const updatedContributors = [...item.contributors, { 
          id: String(Date.now()), 
          name: contributorName, 
          amount: amount, 
          date: dateString, 
          message: message,
          instapayUsername: instapayUsername 
        }];
        const totalContributed = updatedContributors.reduce((sum, contributor) => sum + (contributor.amount || 0), 0);
        return { ...item, contributors: updatedContributors, currentAmount: totalContributed };
      }
      return item;
    });
    
    setWishlistData({
      ...wishlistData,
      items: updatedItems
    });
    
    toast({
      title: 'Thank You!',
      description: `Contribution of EGP ${amount} received from ${contributorName}.`
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading wishlist...</p>
        </div>
      </div>
    );
  }

  if (!wishlistData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Wishlist Not Found</h1>
          <p className="text-gray-600 mb-4">The wishlist you're looking for doesn't exist or may have been removed.</p>
          <a href="/" className="text-red-600 hover:text-red-800 underline">
            Go back to home
          </a>
        </div>
      </div>
    );
  }

  const isOwner = currentUserId === wishlistData.owner.id;
  
  // Sort items: available items first, then claimed items
  const sortedItems = [...wishlistData.items].sort((a, b) => {
    if (a.isClaimed && !b.isClaimed) return 1;
    if (!a.isClaimed && b.isClaimed) return -1;
    return 0;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header with owner info */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            {wishlistData.owner.avatar && (
              <img 
                src={wishlistData.owner.avatar} 
                alt={wishlistData.owner.name}
                className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg"
              />
            )}
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{wishlistData.owner.name}'s Wishlist</h1>
              <p className="text-gray-600">Registry ID: {(wishlistData as any).registryId}</p>
              <p className="text-gray-500 text-sm">Share the joy by contributing to their special moments</p>
            </div>
          </div>
          
          {isOwner && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="text-blue-800">
                🎉 This is how your wishlist appears to guests. You won't see Claim/Contribute buttons as the owner.
              </p>
            </div>
          )}
        </div>

        {/* Wishlist Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedItems.map((item) => (
            <WishlistItem
              key={item.id}
              item={item}
              currentUserId={isOwner ? wishlistData.owner.id : undefined}
              onEdit={() => {}} // Disabled for shared view
              onDelete={() => {}} // Disabled for shared view
              onClaim={handleClaimGift}
              onContribute={handleContribute}
            />
          ))}
        </div>

        {wishlistData.items.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">This wishlist is currently empty.</p>
          </div>
        )}
      </div>

      {/* Modals */}
      <ClaimGiftModal
        isOpen={isClaimGiftModalOpen}
        onClose={() => setIsClaimGiftModalOpen(false)}
        onClaim={handleConfirmClaim}
        item={selectedGiftItem}
      />

      <ContributeModal
        isOpen={isContributeModalOpen}
        onClose={() => setIsContributeModalOpen(false)}
        onContribute={handleContributeSubmit}
        item={selectedGiftItem}
      />
    </div>
  );
};

export default SharedWishlist;