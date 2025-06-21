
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

  return (
    <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-pink-100 px-4 py-4 wedding-section">
      <div className="flex items-center justify-between max-w-md mx-auto">
        <div className="flex items-center gap-3">
          {showBack && (
            <button
              onClick={() => navigate(-1)}
              className="p-2 -ml-2 rounded-full hover:bg-pink-50 transition-colors group"
            >
              <ArrowLeft size={20} className="text-gray-600 group-hover:text-red-600 transition-colors" />
            </button>
          )}
          <h1 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
            {title}
            <span className="sparkle-animation text-sm">✨</span>
          </h1>
        </div>
        {rightElement && <div>{rightElement}</div>}
      </div>
    </div>
  );
};

export default Header;
