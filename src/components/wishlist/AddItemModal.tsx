
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AddItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddItem: (item: {
    name: string;
    description: string;
    imageFile?: File;
    priority: 'Low' | 'Medium' | 'High';
    isClaimable: boolean;
    isContributable: boolean;
    externalLink?: string;
    goalAmount?: number;
  }) => void;
}

const AddItemModal = ({ isOpen, onClose, onAddItem }: AddItemModalProps) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [isClaimable, setIsClaimable] = useState(false);
  const [isContributable, setIsContributable] = useState(false);
  const [externalLink, setExternalLink] = useState('');
  const [goalAmount, setGoalAmount] = useState('');
  const { toast } = useToast();

  const validateUrl = (url: string) => {
    if (!url) return true; // Optional field
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = () => {
    if (!name.trim() || !description.trim()) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please fill in name and description fields.'
      });
      return;
    }

    if (externalLink && !validateUrl(externalLink)) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please enter a valid URL for the external link.'
      });
      return;
    }

    const item = {
      name,
      description,
      imageFile: imageFile || undefined,
      priority,
      isClaimable,
      isContributable,
      externalLink: externalLink || undefined,
      goalAmount: isContributable && goalAmount ? parseFloat(goalAmount) : undefined,
    };

    onAddItem(item);
    handleClose();
  };

  const handleClose = () => {
    setName('');
    setDescription('');
    setImageFile(null);
    setPriority('Medium');
    setIsClaimable(false);
    setIsContributable(false);
    setExternalLink('');
    setGoalAmount('');
    onClose();
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Wishlist Item</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
              <Input
                type="text"
                placeholder="e.g., KitchenAid Mixer"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
              <select
                className="w-full p-2 border border-input rounded-md text-sm bg-background focus:border-ring focus:ring-2 focus:ring-ring focus:ring-offset-2"
                value={priority}
                onChange={(e) => setPriority(e.target.value as 'Low' | 'Medium' | 'High')}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
            <Textarea
              rows={3}
              placeholder="e.g., A versatile mixer for all our baking needs."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">External Link (Optional)</label>
            <Input
              type="url"
              placeholder="e.g., https://www.zara.com/dress-link"
              value={externalLink}
              onChange={(e) => setExternalLink(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Upload Image (Optional)</label>
            <div className="relative">
              <Input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-medium file:bg-red-50 file:text-red-700 hover:file:bg-red-100"
              />
              {imageFile && (
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-sm text-green-600">✓ {imageFile.name}</span>
                  <button
                    onClick={() => setImageFile(null)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-4">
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

          {isContributable && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Goal Amount (EGP)</label>
              <Input
                type="number"
                placeholder="5000"
                value={goalAmount}
                onChange={(e) => setGoalAmount(e.target.value)}
                min="1"
              />
            </div>
          )}

          <div className="flex gap-2 pt-4">
            <Button onClick={handleSubmit} className="flex-1 bg-red-600 hover:bg-red-700">
              Add Item
            </Button>
            <Button variant="outline" onClick={handleClose} className="flex-1">
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddItemModal;
