
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

interface GiftItem {
  id: string;
  name: string;
  [key: string]: any;
}

interface ClaimGiftModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClaim: (itemId: string, claimerName: string, message?: string) => void;
  item: GiftItem | null;
}

const ClaimGiftModal = ({ isOpen, onClose, onClaim, item }: ClaimGiftModalProps) => {
  const [claimerName, setClaimerName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    if (!claimerName.trim()) return;
    
    onClaim(item!.id, claimerName, message || undefined);
    
    // Reset form
    setClaimerName('');
    setMessage('');
    onClose();
  };

  const handleClose = () => {
    setClaimerName('');
    setMessage('');
    onClose();
  };

  if (!item) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Claim Gift: {item.name}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            You're about to claim this gift for the happy couple. Please provide your details:
          </p>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Your Full Name *
            </label>
            <Input
              value={claimerName}
              onChange={(e) => setClaimerName(e.target.value)}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Optional Message
            </label>
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Leave a sweet message for the couple..."
              rows={3}
            />
          </div>

          <div className="flex gap-2 pt-4">
            <Button 
              onClick={handleSubmit}
              disabled={!claimerName.trim()}
              className="flex-1 bg-red-600 hover:bg-red-700"
            >
              Claim Gift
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

export default ClaimGiftModal;
