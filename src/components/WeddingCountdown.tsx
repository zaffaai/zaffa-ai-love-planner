
import React from 'react';
import { Heart, Calendar } from 'lucide-react';

const WeddingCountdown = () => {
  // Mock wedding date - in a real app, this would come from user profile
  const weddingDate = new Date('2024-09-15');
  const today = new Date();
  const timeDiff = weddingDate.getTime() - today.getTime();
  const daysLeft = Math.ceil(timeDiff / (1000 * 3600 * 24));

  if (daysLeft <= 0) {
    return (
      <div className="countdown-banner px-4 py-3 text-center">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center gap-2 text-red-700">
            <Heart size={16} className="text-red-600 fill-current sparkle-animation" />
            <span className="font-semibold">Congratulations on your special day! 💕</span>
            <Heart size={16} className="text-red-600 fill-current sparkle-animation" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="countdown-banner px-4 py-3 text-center">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-center gap-2 text-red-700">
          <Calendar size={16} className="text-red-600" />
          <span className="font-semibold">
            {daysLeft} Days Until the Big Day
          </span>
          <span className="sparkle-animation">💍</span>
        </div>
      </div>
    </div>
  );
};

export default WeddingCountdown;
