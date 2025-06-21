
import React from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CompleteProfileBannerProps {
  onComplete: () => void;
  onDismiss: () => void;
}

const CompleteProfileBanner = ({ onComplete, onDismiss }: CompleteProfileBannerProps) => {
  return (
    <div className="bg-gradient-to-r from-red-50 to-pink-50 border-b border-red-200 px-4 py-3">
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        <div className="flex items-center gap-4">
          <span className="text-red-600 font-medium">
            Complete your profile to get personalized recommendations
          </span>
          <Button
            onClick={onComplete}
            size="sm"
            className="bg-red-600 hover:bg-red-700 text-white px-4"
          >
            Complete Profile
          </Button>
        </div>
        
        <button
          onClick={onDismiss}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
};

export default CompleteProfileBanner;
