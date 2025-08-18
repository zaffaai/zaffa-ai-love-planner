
import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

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
  externalLink?: string;
  [key: string]: any;
}

interface EditItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdateItem: (item: GiftItem) => void;
  item: GiftItem | null;
}

const EditItemModal = ({ isOpen, onClose, onUpdateItem, item }: EditItemModalProps) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [externalLink, setExternalLink] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    if (item) {
      setName(item.name);
      setDescription(item.description);
      setPriority(item.priority);
      setExternalLink(item.externalLink || '');
      setImageFile(null);
    }
  }, [item]);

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

    if (item) {
      const updatedItem = {
        ...item,
        name,
        description,
        priority,
        externalLink: externalLink || undefined,
        imageFile: imageFile || item.imageFile,
      };

      onUpdateItem(updatedItem);
      handleClose();
    }
  };

  const handleClose = () => {
    setImageFile(null);
    onClose();
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
    }
  };

  if (!item) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Wishlist Item</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
              <Input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
              <select
                className="w-full p-2 border rounded-md text-sm"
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Update Image (Optional)</label>
            <div className="relative">
              <Input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="file:mr-4 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:bg-red-50 file:text-red-700"
              />
              {imageFile && (
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-xs text-green-600">✓ {imageFile.name}</span>
                  <button
                    onClick={() => setImageFile(null)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X size={12} />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button onClick={handleSubmit} className="flex-1 bg-blue-600 hover:bg-blue-700">
              Update Item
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

export default EditItemModal;
