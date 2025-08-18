
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Search, Heart, CheckSquare, User, X, LogOut, Gift, Bot, Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/explore', icon: Search, label: 'Explore' },
    { path: '/favorites', icon: Heart, label: 'Favorites' },
    { path: '/services', icon: Palette, label: 'Services' },
    { path: '/todo', icon: CheckSquare, label: 'To-Do' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  const handleNavigation = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full w-64 bg-white shadow-xl z-50 flex flex-col
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:relative lg:shadow-none lg:border-r lg:border-border
      `}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3 w-full">
              <img 
                src="/lovable-uploads/b612e1f4-7718-472a-8702-9ffa932b7195.png" 
                alt="Zaffa"
                className="w-12 h-12 object-contain"
              />
              <span className="text-xl font-bold text-gray-900">Zaffa AI</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="lg:hidden absolute top-0 right-0"
            >
              <X size={20} />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="space-y-2 flex-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <button
                  key={item.path}
                  onClick={() => handleNavigation(item.path)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                    isActive 
                      ? 'bg-red-50 text-red-700 border border-red-200' 
                      : 'text-gray-800 hover:bg-red-50 hover:text-red-600'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}

            {/* Wishlist - Coming Soon */}
            <div className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 cursor-not-allowed">
              <Gift size={20} />
              <span className="font-medium">Wishlist</span>
              <Badge variant="secondary" className="bg-gray-100 text-gray-600 border-gray-200 text-xs">
                Coming Soon
              </Badge>
            </div>

            {/* Nour AI - Coming Soon */}
            <div className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 cursor-not-allowed">
              <Bot size={24} />
              <span className="font-medium">Nour – AI Wedding Planner</span>
              <Badge variant="secondary" className="bg-gray-100 text-gray-600 border-gray-200 text-xs">
                Coming Soon
              </Badge>
            </div>
          </nav>
        </div>

        {/* Logout at bottom */}
        <div className="p-6 mt-auto border-t border-border">
          <button
            onClick={() => {
              // Handle logout logic here
              console.log('Logout clicked');
            }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-50 transition-all duration-200"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
