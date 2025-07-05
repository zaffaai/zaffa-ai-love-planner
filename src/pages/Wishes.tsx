
import React, { useState } from 'react';
import { Plus, Share2, Copy, Heart, Gift, DollarSign, Clock, CheckCircle, Edit, Trash2, Upload, X } from 'lucide-react';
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
  imageUrl?: string;
  imageFile?: File;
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
    imageUrl: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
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
    imageUrl: 'https://images.unsplash.com/photo-1631049552240-59c37f38802b?w=400&h=300&fit=crop',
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
  },
];

const Wishes = () => {
  const [items, setItems] = useState<GiftItem[]>(mockData);
  const [newItemName, setNewItemName] = useState('');
  const [newItemDescription, setNewItemDescription] = useState('');
  const [newItemImageFile, setNewItemImageFile] = useState<File | null>(null);
  const [newItemPriority, setNewItemPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [isClaimable, setIsClaimable] = useState(false);
  const [isContributable, setIsContributable] = useState(false);
  const [editItemId, setEditItemId] = useState<string | null>(null);
  const [editedItemName, setEditedItemName] = useState('');
  const [editedItemDescription, setEditedItemDescription] = useState('');
  const [editedItemImageFile, setEditedItemImageFile] = useState<File | null>(null);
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

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, isEdit = false) => {
    const file = e.target.files?.[0];
    if (file) {
      if (isEdit) {
        setEditedItemImageFile(file);
      } else {
        setNewItemImageFile(file);
      }
    }
  };

  const getImageUrl = (item: GiftItem) => {
    if (item.imageFile) {
      return URL.createObjectURL(item.imageFile);
    }
    return item.imageUrl;
  };

  const handleAddItem = () => {
    if (!newItemName.trim() || !newItemDescription.trim()) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please fill in name and description fields.'
      });
      return;
    }

    const newItem: GiftItem = {
      id: String(Date.now()),
      name: newItemName,
      description: newItemDescription,
      imageFile: newItemImageFile || undefined,
      priority: newItemPriority,
      isClaimable: isClaimable,
      isContributable: isContributable,
      isClaimed: false,
      contributors: [],
    };
    setItems([...items, newItem]);
    setNewItemName('');
    setNewItemDescription('');
    setNewItemImageFile(null);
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
    setEditedItemImageFile(null);
    setEditedItemPriority(item.priority);
  };

  const handleUpdateItem = () => {
    if (!editedItemName.trim() || !editedItemDescription.trim()) {
       toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please fill in name and description fields.'
      });
      return;
    }

    setItems(items.map(item =>
      item.id === editItemId
        ? { 
            ...item, 
            name: editedItemName, 
            description: editedItemDescription, 
            imageFile: editedItemImageFile || item.imageFile,
            priority: editedItemPriority 
          }
        : item
    ));
    setEditItemId(null);
    setEditedItemImageFile(null);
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Upload Image (Optional)</label>
              <div className="relative">
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e)}
                  className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-medium file:bg-red-50 file:text-red-700 hover:file:bg-red-100"
                />
                {newItemImageFile && (
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-sm text-green-600">✓ {newItemImageFile.name}</span>
                    <button
                      onClick={() => setNewItemImageFile(null)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X size={16} />
                    </button>
                  </div>
                )}
              </div>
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
                  className="mr-2 w-4 h-4"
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
                  className="mr-2 w-4 h-4"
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
                  <div className="mb-2">
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, true)}
                      className="file:mr-4 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:bg-red-50 file:text-red-700"
                    />
                    {editedItemImageFile && (
                      <div className="mt-1 flex items-center gap-2">
                        <span className="text-xs text-green-600">✓ {editedItemImageFile.name}</span>
                        <button
                          onClick={() => setEditedItemImageFile(null)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <X size={12} />
                        </button>
                      </div>
                    )}
                  </div>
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
                  {(item.imageUrl || item.imageFile) && (
                    <div className="relative mb-4">
                      <img 
                        src={getImageUrl(item)} 
                        alt={item.name} 
                        className="w-full h-48 object-cover rounded-md" 
                      />
                      <Badge className={`absolute top-2 right-2 rounded-full px-2.5 py-0.5 shadow-md ${priorityColors[item.priority]}`}>
                        {item.priority}
                      </Badge>
                    </div>
                  )}
                  
                  {!(item.imageUrl || item.imageFile) && (
                    <Badge className={`mb-4 rounded-full px-2.5 py-0.5 shadow-md ${priorityColors[item.priority]}`}>
                      {item.priority}
                    </Badge>
                  )}
                  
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

                    <div className="flex gap-2">
                      {item.isClaimable && !item.isClaimed && (
                        <Button size="sm" onClick={() => handleClaimGift(item)} className="bg-red-600 hover:bg-red-700">
                          <Gift className="w-4 h-4 mr-2" />
                          Claim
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
