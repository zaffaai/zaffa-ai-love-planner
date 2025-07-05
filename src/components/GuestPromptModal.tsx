
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Heart, User, Gift } from 'lucide-react';

interface GuestPromptModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
  onSignup: () => void;
}

const GuestPromptModal = ({ isOpen, onClose, onLogin, onSignup }: GuestPromptModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-white">
        <DialogHeader>
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
              <Heart className="w-8 h-8 text-red-600" />
            </div>
          </div>
          <DialogTitle className="text-xl font-bold text-gray-900 text-center mb-4">
            Sign In to Continue
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <p className="text-gray-600 text-center">
            To access this feature and create your personalized wedding experience, please sign in or create an account.
          </p>
          
          <div className="flex items-center gap-4 py-4">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <User size={16} />
              <span>Personal profile</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Gift size={16} />
              <span>Wish lists</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Heart size={16} />
              <span>Favorites</span>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={onLogin}
              className="flex-1 border-red-200 text-red-600 hover:bg-red-50"
            >
              Sign In
            </Button>
            <Button
              onClick={onSignup}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white"
            >
              Sign Up
            </Button>
          </div>
          
          <Button
            variant="ghost"
            onClick={onClose}
            className="w-full text-gray-500 hover:bg-gray-50"
          >
            Continue as Guest
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default GuestPromptModal;
