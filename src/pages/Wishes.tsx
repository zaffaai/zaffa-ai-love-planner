
import React, { useState } from 'react';
import { Plus, Share2, Copy, Heart, Gift, DollarSign, Clock, CheckCircle, Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import ClaimGiftModal from '@/components/ClaimGiftModal';
import ContributeModal from '@/components/ContributeModal';

interface Contributor {
  id: string;
  name: string;
  message?: string;
  amount?: number;
  date: string;
}

interface GiftItem {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  priority: 'Low' | 'Medium' | 'High';
  isClaimable: boolean;
  isContributable: boolean;
  isClaimed: boolean;
  goalAmount?: number;
  currentAmount?: number;
  contributors: Contributor[];
  instapayUsername?: string;
  mobileNumber?: string;
  [key: string]: any;
}

const mockData: GiftItem[] = [
  {
    id: '1',
    name: 'KitchenAid Stand Mixer',
    description: 'A versatile and powerful mixer for all our baking needs.',
    imageUrl: 'https://m.media-amazon.com/images/I/61wajUj49JL._AC_SL1200_.jpg',
    priority: 'High',
    isClaimable: true,
    isContributable: false,
    isClaimed: false,
    instapayUsername: 'testinstapay',
    mobileNumber: '01234567890',
    contributors: [],
  },
  {
    id: '2',
    name: 'Luxury Bedding Set',
    description: 'High-quality sheets and duvet cover for a comfortable night\'s sleep.',
    imageUrl: 'https://cdn.shopify.com/s/files/1/0267/4993/products/WHITELINENBEDDINGSET.jpg?v=1678984194',
    priority: 'Medium',
    isClaimable: true,
    isContributable: false,
    isClaimed: true,
    contributors: [],
  },
  {
    id: '3',
    name: 'Honeymoon Fund',
    description: 'Help us create unforgettable memories on our dream honeymoon.',
    imageUrl: 'https://images.unsplash.com/photo-1472552944176-1a946994c6aa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGhvbmV5bW9vbiUyMGZ1bmR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60',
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
  },
  {
    id: '4',
    name: 'Espresso Machine',
    description: 'For the love of coffee, let\'s start our mornings right.',
    imageUrl: 'https://www.seattlecoffeegear.com/media/catalog/product/cache/1/image/900x900/9df78eab33525d08d6e5fb8d27136e95/r/a/rancilio-silvia-pro-x-black_1.jpg',
    priority: 'Medium',
    isClaimable: false,
    isContributable: true,
    isClaimed: false,
    goalAmount: 3000,
    currentAmount: 1200,
    contributors: [
      { id: 'c5', name: 'Eve Brown', amount: 200, date: '2023-08-20', message: 'Enjoy your coffee!' },
      { id: 'c6', name: 'Charlie Davis', amount: 1000, date: '2023-08-25', message: 'Cheers!' },
    ],
  },
  {
    id: '5',
    name: 'Smart Home Starter Kit',
    description: 'Automate our home with lights, security, and entertainment.',
    imageUrl: 'https://m.media-amazon.com/images/I/71ZdlNxEJeL._AC_SL1500_.jpg',
    priority: 'Low',
    isClaimable: false,
    isContributable: true,
    isClaimed: false,
    goalAmount: 2000,
    currentAmount: 500,
    contributors: [
      { id: 'c7', name: 'Grace Taylor', amount: 500, date: '2023-08-30', message: 'Have fun with your smart home!' },
    ],
  },
];

const Wishes = () => {
  const [items, setItems] = useState<GiftItem[]>(mockData);
  const [newItemName, setNewItemName] = useState('');
  const [newItemDescription, setNewItemDescription] = useState('');
  const [newItemImageUrl, setNewItemImageUrl] = useState('');
  const [newItemPriority, setNewItemPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [isClaimable, setIsClaimable] = useState(false);
  const [isContributable, setIsContributable] = useState(false);
  const [editItemId, setEditItemId] = useState<string | null>(null);
  const [editedItemName, setEditedItemName] = useState('');
  const [editedItemDescription, setEditedItemDescription] = useState('');
  const [editedItemImageUrl, setEditedItemImageUrl] = useState('');
  const [editedItemPriority, setEditedItemPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [isClaimGiftModalOpen, setIsClaimGiftModalOpen] = useState(false);
  const [selectedGiftItem, setSelectedGiftItem] = useState<GiftItem | null>(null);
  const [isContributeModalOpen, setIsContributeModalOpen] = useState(false);
  const { toast } = useToast();

  const priorityColors = {
    Low: 'bg-gray-100 text-gray-800',
    Medium: 'bg-yellow-100 text-yellow-800', 
    High: 'bg-red-100 text-red-800'
  };

  const handleAddItem = () => {
    if (!newItemName.trim() || !newItemDescription.trim() || !newItemImageUrl.trim()) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please fill in all fields.'
      });
      return;
    }

    const newItem: GiftItem = {
      id: String(Date.now()),
      name: newItemName,
      description: newItemDescription,
      imageUrl: newItemImageUrl,
      priority: newItemPriority,
      isClaimable: isClaimable,
      isContributable: isContributable,
      isClaimed: false,
      contributors: [],
    };
    setItems([...items, newItem]);
    setNewItemName('');
    setNewItemDescription('');
    setNewItemImageUrl('');
    setNewItemPriority('Medium');
    setIsClaimable(false);
    setIsContributable(false);
    toast({
      title: 'Success',
      description: 'Item added to the wishlist.'
    });
  };

  const handleEditItem = (item: GiftItem) => {
    setEditItemId(item.id);
    setEditedItemName(item.name);
    setEditedItemDescription(item.description);
    setEditedItemImageUrl(item.imageUrl);
    setEditedItemPriority(item.priority);
  };

  const handleUpdateItem = () => {
    if (!editedItemName.trim() || !editedItemDescription.trim() || !editedItemImageUrl.trim()) {
       toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please fill in all fields.'
      });
      return;
    }

    setItems(items.map(item =>
      item.id === editItemId
        ? { ...item, name: editedItemName, description: editedItemDescription, imageUrl: editedItemImageUrl, priority: editedItemPriority }
        : item
    ));
    setEditItemId(null);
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

  const handleContributeSubmit = (itemId: string, contributorName: string, amount: number, message?: string) => {
    const now = new Date();
    const dateString = now.toISOString().split('T')[0];

    setItems(items.map(item => {
      if (item.id === itemId) {
        const updatedContributors = [...item.contributors, { id: String(Date.now()), name: contributorName, amount: amount, date: dateString, message: message }];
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

  const handleCloseClaimGiftModal = () => {
    setIsClaimGiftModalOpen(false);
    setSelectedGiftItem(null);
  };

   const handleCloseContributeModal = () => {
    setIsContributeModalOpen(false);
    setSelectedGiftItem(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Wishes & Wants</h1>

        {/* Add New Item Form */}
        <div className="wedding-card p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Add New Item</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <Input
                type="text"
                placeholder="e.g., KitchenAid Mixer"
                value={newItemName}
                onChange={(e) => setNewItemName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
              <Input
                type="text"
                placeholder="e.g., https://example.com/mixer.jpg"
                value={newItemImageUrl}
                onChange={(e) => setNewItemImageUrl(e.target.value)}
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <Textarea
              rows={3}
              placeholder="e.g., A versatile mixer for all our baking needs."
              value={newItemDescription}
              onChange={(e) => setNewItemDescription(e.target.value)}
            />
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
            <select
              className="w-full p-2 border rounded-md text-sm"
              value={newItemPriority}
              onChange={(e) => setNewItemPriority(e.target.value as 'Low' | 'Medium' | 'High')}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
          <div className="mt-4 flex gap-4">
            <div>
              <label className="inline-flex items-center">
                <Input
                  type="checkbox"
                  className="mr-2"
                  checked={isClaimable}
                  onChange={(e) => setIsClaimable(e.target.checked)}
                />
                <span>Claimable</span>
              </label>
            </div>
            <div>
              <label className="inline-flex items-center">
                <Input
                  type="checkbox"
                  className="mr-2"
                  checked={isContributable}
                  onChange={(e) => setIsContributable(e.target.checked)}
                />
                <span>Contributable</span>
              </label>
            </div>
          </div>
          <Button onClick={handleAddItem} className="mt-6 bg-red-600 hover:bg-red-700">Add Item</Button>
        </div>

        {/* Wishlist Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div key={item.id} className="wedding-card p-6">
              {editItemId === item.id ? (
                <div>
                  <Input
                    type="text"
                    className="mb-2"
                    value={editedItemName}
                    onChange={(e) => setEditedItemName(e.target.value)}
                  />
                  <Input
                    type="text"
                    className="mb-2"
                    value={editedItemImageUrl}
                    onChange={(e) => setEditedItemImageUrl(e.target.value)}
                  />
                  <Textarea
                    rows={3}
                    className="mb-2"
                    value={editedItemDescription}
                    onChange={(e) => setEditedItemDescription(e.target.value)}
                  />
                  <select
                    className="w-full p-2 border rounded-md text-sm mb-2"
                    value={editedItemPriority}
                    onChange={(e) => setEditedItemPriority(e.target.value as 'Low' | 'Medium' | 'High')}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                  <div className="flex gap-2">
                    <Button onClick={handleUpdateItem} className="bg-blue-600 hover:bg-blue-700">Update</Button>
                    <Button variant="outline" onClick={() => setEditItemId(null)}>Cancel</Button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="relative">
                    <img src={item.imageUrl} alt={item.name} className="w-full h-48 object-cover rounded-md mb-4" />
                    <Badge className={`absolute top-2 right-2 rounded-full px-2.5 py-0.5 shadow-md ${priorityColors[item.priority]}`}>
                      {item.priority}
                    </Badge>
                  </div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-2">{item.name}</h2>
                  <p className="text-gray-600 mb-4">{item.description}</p>

                  {item.isContributable && (
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Progress</span>
                        <span>EGP {item.currentAmount || 0} / {item.goalAmount}</span>
                      </div>
                      <Progress value={(item.currentAmount || 0) / (item.goalAmount || 1) * 100} className="h-2 mb-2" />
                      <p className="text-xs text-gray-500">
                        EGP {item.goalAmount! - (item.currentAmount || 0)} remaining
                      </p>
                    </div>
                  )}

                  <div className="flex justify-between items-center mt-4">
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-gray-500 hover:text-gray-700 border-gray-200"
                        onClick={() => handleEditItem(item)}
                      >
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-red-500 hover:text-red-700 border-gray-200"
                        onClick={() => handleDeleteItem(item.id)}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </Button>
                    </div>

                    <div>
                      {item.isClaimable && !item.isClaimed && (
                        <Button size="sm" onClick={() => handleClaimGift(item)} className="bg-red-600 hover:bg-red-700">
                          <Gift className="w-4 h-4 mr-2" />
                          Claim Gift
                        </Button>
                      )}
                      {item.isContributable && (
                        <Button size="sm" onClick={() => handleContribute(item)} className="bg-blue-600 hover:bg-blue-700">
                          <DollarSign className="w-4 h-4 mr-2" />
                          Contribute
                        </Button>
                      )}
                      {item.isClaimed && (
                        <Badge className="bg-green-100 text-green-800 rounded-full px-2.5 py-0.5">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Claimed
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Claim Gift Modal */}
      <ClaimGiftModal
        isOpen={isClaimGiftModalOpen}
        onClose={handleCloseClaimGiftModal}
        onClaim={handleConfirmClaim}
        item={selectedGiftItem}
      />

      {/* Contribute Modal */}
      <ContributeModal
        isOpen={isContributeModalOpen}
        onClose={handleCloseContributeModal}
        onContribute={handleContributeSubmit}
        item={selectedGiftItem}
      />
    </div>
  );
};

export default Wishes;
