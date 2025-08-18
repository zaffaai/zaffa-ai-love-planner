
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Copy, Share2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ShareWishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistId?: string;
}

const ShareWishlistModal = ({ isOpen, onClose, wishlistId }: ShareWishlistModalProps) => {
  const [shareLink] = useState(`${window.location.origin}/wishlist/shared/${wishlistId || 'demo'}`);
  const { toast } = useToast();

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      toast({
        title: 'Link Copied!',
        description: 'The wishlist link has been copied to your clipboard.'
      });
    } catch (err) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to copy link. Please try again.'
      });
    }
  };

  const handleShareNative = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Wedding Wishlist',
          text: 'Check out our wedding wishlist!',
          url: shareLink,
        });
      } catch (err) {
        // User cancelled or error occurred
      }
    } else {
      handleCopyLink();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Share Your Wishlist</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Share your wishlist with friends and family so they can contribute to your special day!
          </p>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Public Wishlist Link
            </label>
            <div className="flex gap-2">
              <Input
                value={shareLink}
                readOnly
                className="flex-1"
              />
              <Button
                variant="outline"
                onClick={handleCopyLink}
                className="px-3"
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button onClick={handleShareNative} className="flex-1 bg-red-600 hover:bg-red-700">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" onClick={onClose} className="flex-1">
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ShareWishlistModal;
