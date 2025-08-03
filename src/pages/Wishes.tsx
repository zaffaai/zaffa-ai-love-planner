
import React, { useState } from 'react';
import { Plus, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import ClaimGiftModal from '@/components/ClaimGiftModal';
import ContributeModal from '@/components/ContributeModal';
import AddItemModal from '@/components/wishlist/AddItemModal';
import EditItemModal from '@/components/wishlist/EditItemModal';
import WishlistItem from '@/components/wishlist/WishlistItem';
import ShareWishlistModal from '@/components/wishlist/ShareWishlistModal';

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

const mockData: GiftItem[] = [
  {
    id: '1',
    name: 'KitchenAid Stand Mixer',
    description: 'A versatile and powerful mixer for all our baking needs.',
    imageUrl: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
    priority: 'High',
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
    priority: 'Medium',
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
    priority: 'High',
    isClaimable: false,
    isContributable: true,
    isClaimed: false,
    goalAmount: 5000,
    currentAmount: 2750,
    contributors: [
      { id: 'c1', name: 'John Doe', amount: 500, date: '2023-08-01', message: 'Congrats!' },
      { id: 'c2', name: 'Jane Smith', amount: 750, date: '2023-08-05', message: 'Best wishes!' },
      { id: 'c3', name: 'Alice Johnson', amount: 1000, date: '2023-08-10', message: 'Happy wedding!' },
      { id: 'c4', name: 'Bob Williams', amount: 500, date: '2023-08-15', message: 'All the best!' },
    ],
    createdBy: 'user123',
  },
];

const Wishes = () => {
  const [items, setItems] = useState<GiftItem[]>(mockData);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<GiftItem | null>(null);
  const [isClaimGiftModalOpen, setIsClaimGiftModalOpen] = useState(false);
  const [selectedGiftItem, setSelectedGiftItem] = useState<GiftItem | null>(null);
  const [isContributeModalOpen, setIsContributeModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const { toast } = useToast();

  // Mock current user ID - in real app, this would come from auth context
  const currentUserId = 'user123'; // Same as creator to test ownership logic

  const handleAddItem = (newItemData: {
    name: string;
    description: string;
    imageFile?: File;
    priority: 'Low' | 'Medium' | 'High';
    isClaimable: boolean;
    isContributable: boolean;
    externalLink?: string;
    goalAmount?: number;
  }) => {
    const newItem: GiftItem = {
      id: String(Date.now()),
      ...newItemData,
      isClaimed: false,
      contributors: [],
      currentAmount: 0,
      createdBy: currentUserId,
    };
    
    setItems([...items, newItem]);
    toast({
      title: 'Success',
      description: 'Item added to the wishlist.'
    });
  };

  const handleEditItem = (item: GiftItem) => {
    setEditingItem(item);
    setIsEditModalOpen(true);
  };

  const handleUpdateItem = (updatedItem: GiftItem) => {
    setItems(items.map(item =>
      item.id === updatedItem.id ? updatedItem : item
    ));
    setIsEditModalOpen(false);
    setEditingItem(null);
    toast({
      title: 'Success',
      description: 'Item updated successfully.'
    });
  };

  const handleDeleteItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
    toast({
      title: 'Success',
      description: 'Item deleted from the wishlist.'
    });
  };

  const handleClaimGift = (item: GiftItem) => {
    setSelectedGiftItem(item);
    setIsClaimGiftModalOpen(true);
  };

  const handleContribute = (item: GiftItem) => {
    setSelectedGiftItem(item);
    setIsContributeModalOpen(true);
  };

  const handleConfirmClaim = (itemId: string, claimerName: string, message?: string) => {
    setItems(items.map(item =>
      item.id === itemId ? { ...item, isClaimed: true } : item
    ));
    toast({
      title: 'Thank You!',
      description: `Gift claimed by ${claimerName}. The couple will be notified.`
    });
  };

  const handleContributeSubmit = (itemId: string, contributorName: string, amount: number, message?: string, instapayUsername?: string) => {
    const now = new Date();
    const dateString = now.toISOString().split('T')[0];

    setItems(items.map(item => {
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
    }));
    toast({
      title: 'Thank You!',
      description: `Contribution of EGP ${amount} received from ${contributorName}.`
    });
  };

  const handleMarkComplete = (itemId: string) => {
    setItems(items.map(item =>
      item.id === itemId ? { ...item, isCompleted: !item.isCompleted } : item
    ));
    const item = items.find(i => i.id === itemId);
    toast({
      title: 'Success',
      description: `Item "${item?.name}" marked as ${item?.isCompleted ? 'incomplete' : 'complete'}.`
    });
  };

  // Sort items: available items first, then claimed items
  const sortedItems = [...items].sort((a, b) => {
    if (a.isClaimed && !b.isClaimed) return 1;
    if (!a.isClaimed && b.isClaimed) return -1;
    return 0;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Wishes & Wants</h1>
          <div className="flex gap-3">
            <Button
              onClick={() => setIsShareModalOpen(true)}
              variant="outline"
              className="border-red-200 text-red-600 hover:bg-red-50"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share Wishlist
            </Button>
            <Button
              onClick={() => setIsAddModalOpen(true)}
              className="bg-red-600 hover:bg-red-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Item
            </Button>
          </div>
        </div>

        {/* Wishlist Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedItems.map((item) => (
            <WishlistItem
              key={item.id}
              item={item}
              currentUserId={currentUserId}
              onEdit={handleEditItem}
              onDelete={handleDeleteItem}
              onClaim={handleClaimGift}
              onContribute={handleContribute}
              onMarkComplete={handleMarkComplete}
            />
          ))}
        </div>

        {items.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">No items in your wishlist yet.</p>
            <Button
              onClick={() => setIsAddModalOpen(true)}
              className="bg-red-600 hover:bg-red-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Item
            </Button>
          </div>
        )}
      </div>

      {/* Modals */}
      <AddItemModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddItem={handleAddItem}
      />

      <EditItemModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onUpdateItem={handleUpdateItem}
        item={editingItem}
      />

      <ShareWishlistModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        wishlistId="demo-wishlist"
      />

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

export default Wishes;
