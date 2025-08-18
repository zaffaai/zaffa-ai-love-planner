
import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  rightElement?: React.ReactNode;
}

const Header = ({ title, showBack = false, rightElement }: HeaderProps) => {
  const navigate = useNavigate();

  // Mock wedding date - in a real app, this would come from user profile/context
  const weddingDate = '2024-09-15'; // This should be pulled from user profile
  
  const calculateDaysUntilWedding = () => {
    if (!weddingDate) return null;
    
    const today = new Date();
    const wedding = new Date(weddingDate);
    const diffTime = wedding.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return null; // Wedding has passed
    if (diffDays === 0) return 'Today is the Big Day! 💍';
    if (diffDays === 1) return '1 Day Until the Big Day 💍';
    
    return `${diffDays} Days Until the Big Day 💍`;
  };

  const countdownText = calculateDaysUntilWedding();

  return (
    <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-pink-100">
      {/* Wedding Countdown */}
      {countdownText && (
        <div className="bg-gradient-to-r from-rose-50 to-pink-50 border-b border-pink-100 px-4 py-2">
          <div className="max-w-md mx-auto text-center">
            <p className="text-sm font-medium text-rose-600">{countdownText}</p>
          </div>
        </div>
      )}
      
      {/* Main Header */}
      <div className="px-4 py-4">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div className="flex items-center gap-3">
            {showBack && (
              <button
                onClick={() => navigate(-1)}
                className="p-2 -ml-2 rounded-full hover:bg-pink-50 transition-colors"
              >
                <ArrowLeft size={20} className="text-gray-600" />
              </button>
            )}
            <h1 className="text-xl font-semibold text-gray-800">{title}</h1>
          </div>
          {rightElement && <div>{rightElement}</div>}
        </div>
      </div>
    </div>
  );
};

export default Header;
