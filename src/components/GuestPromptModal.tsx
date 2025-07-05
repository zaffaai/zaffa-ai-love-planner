
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface GuestPromptModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GuestPromptModal = ({ isOpen, onClose }: GuestPromptModalProps) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleLogin = () => {
    onClose();
    navigate('/login');
  };

  const handleSignup = () => {
    onClose();
    navigate('/signup');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-red-600" />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Join Zaffa AI</h2>
          <p className="text-gray-600 mb-6">
            Sign up or log in to access all features including favorites, wishlist, and chat with Nour!
          </p>

          <div className="space-y-3">
            <Button 
              onClick={handleSignup}
              className="w-full bg-red-600 hover:bg-red-700 text-white"
            >
              Sign Up
            </Button>
            <Button 
              onClick={handleLogin}
              variant="outline"
              className="w-full border-red-200 text-red-600 hover:bg-red-50"
            >
              Log In
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuestPromptModal;
