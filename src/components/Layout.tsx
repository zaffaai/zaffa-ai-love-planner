
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Heart, Home, Search, Star, User, Gift, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import CompleteProfileBanner from './CompleteProfileBanner';
import GuestPromptModal from './GuestPromptModal';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showProfileBanner, setShowProfileBanner] = useState(true);
  const [showGuestPrompt, setShowGuestPrompt] = useState(false);
  const [registrySearch, setRegistrySearch] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  
  // Mock user state - in real app, this would come from auth context
  const isLoggedIn = true; // Change to false to test guest behavior
  
  const hideNavigation = location.pathname === '/login' || location.pathname === '/signup' || location.pathname === '/onboarding';
  const isSharedWishlistPage = location.pathname.startsWith('/wishlist/shared/');
  const showGuestHeader = isSharedWishlistPage && !isLoggedIn;
  const isProfileIncomplete = (() => {
    try {
      const raw = localStorage.getItem('userProfile');
      if (!raw) return true; // no profile saved => incomplete
      const p = JSON.parse(raw);
      if (p?.profileComplete === true) return false; // explicit completion flag
      const required = ['phoneNumber', 'city', 'weddingDate'];
      return !required.every((k) => p?.[k] && String(p[k]).trim() !== '');
    } catch {
      return true;
    }
  })();
  const shouldShowBanner = isLoggedIn && isProfileIncomplete && showProfileBanner && (location.pathname === '/' || location.pathname === '/profile');

  const navigationItems = [
    { name: 'Home', path: '/', icon: Home, guestAllowed: true },
    { name: 'Explore', path: '/explore', icon: Search, guestAllowed: true },
    { name: 'Wishes & Wants', path: '/wishes', icon: Gift, guestAllowed: false },
    { name: 'Chat with Nour', path: '/nour', icon: MessageCircle, guestAllowed: false },
    { name: 'Favorites', path: '/favorites', icon: Star, guestAllowed: false },
    { name: 'Profile', path: '/profile', icon: User, guestAllowed: false },
  ];

  const handleNavigation = (item: typeof navigationItems[0]) => {
    if (!isLoggedIn && !item.guestAllowed) {
      setShowGuestPrompt(true);
      return;
    }
    navigate(item.path);
  };

  const handleRegistrySearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (registrySearch.trim()) {
      // Navigate to wishlist using registry ID
      navigate(`/wishlist/shared/${registrySearch.trim()}`);
      setRegistrySearch('');
    }
  };

  if (hideNavigation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Guest Header for Shared Wishlist */}
      {showGuestHeader ? (
        <nav className="bg-white/95 backdrop-blur-sm border-b border-pink-100 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              {/* Logo */}
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
                <Heart className="w-8 h-8 text-red-600" />
                <span className="text-xl font-bold text-gray-900">Zaffa AI</span>
              </div>

              {/* Registry Search (Mobile Hidden) */}
              <div className="hidden md:block flex-1 max-w-md mx-8">
                <form onSubmit={handleRegistrySearch}>
                  <Input
                    value={registrySearch}
                    onChange={(e) => setRegistrySearch(e.target.value)}
                    placeholder="Enter Registry ID (e.g., #ZAF-4832)"
                    className="w-full border-pink-200 focus:border-red-400 focus:ring-red-400"
                  />
                </form>
              </div>

              {/* Login/Signup Buttons */}
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  onClick={() => navigate(`/login?returnTo=${encodeURIComponent(location.pathname)}`)}
                  className="border-red-200 text-red-600 hover:bg-red-50"
                >
                  Login
                </Button>
                <Button
                  onClick={() => navigate(`/signup?returnTo=${encodeURIComponent(location.pathname)}`)}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  Sign Up
                </Button>
              </div>
            </div>
            
            {/* Mobile Registry Search */}
            <div className="md:hidden pb-3">
              <form onSubmit={handleRegistrySearch}>
                <Input
                  value={registrySearch}
                  onChange={(e) => setRegistrySearch(e.target.value)}
                  placeholder="Enter Registry ID (e.g., #ZAF-4832)"
                  className="w-full border-pink-200 focus:border-red-400 focus:ring-red-400"
                />
              </form>
            </div>
          </div>
        </nav>
      ) : (
        /* Regular Navigation Bar */
        <nav className="bg-white/95 backdrop-blur-sm border-b border-pink-100 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              {/* Logo */}
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
                <Heart className="w-8 h-8 text-red-600" />
                <span className="text-xl font-bold text-gray-900">Zaffa AI</span>
              </div>

              {/* Registry Search (Desktop) */}
              <div className="hidden lg:block flex-1 max-w-sm mx-8">
                <form onSubmit={handleRegistrySearch}>
                  <Input
                    value={registrySearch}
                    onChange={(e) => setRegistrySearch(e.target.value)}
                    placeholder="Search Registry ID"
                    className="w-full border-pink-200 focus:border-red-400 focus:ring-red-400"
                  />
                </form>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-8">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  const isDisabled = !isLoggedIn && !item.guestAllowed;
                  return (
                    <button
                      key={item.name}
                      onClick={() => handleNavigation(item)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        location.pathname === item.path
                          ? 'text-red-600 bg-red-50'
                          : isDisabled
                          ? 'text-gray-400 cursor-not-allowed opacity-60'
                          : 'text-gray-600 hover:text-red-600 hover:bg-red-50'
                      }`}
                    >
                      <Icon size={18} />
                      {item.name}
                    </button>
                  );
                })}
              </div>

              {/* Mobile menu button */}
              <div className="md:hidden">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="text-gray-600"
                >
                  {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                </Button>
              </div>
            </div>
            
            {/* Mobile Registry Search for logged in users */}
            {!showGuestHeader && (
              <div className="lg:hidden pb-3">
                <form onSubmit={handleRegistrySearch}>
                  <Input
                    value={registrySearch}
                    onChange={(e) => setRegistrySearch(e.target.value)}
                    placeholder="Search Registry ID"
                    className="w-full border-pink-200 focus:border-red-400 focus:ring-red-400"
                  />
                </form>
              </div>
            )}
          </div>

          {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-pink-100">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isDisabled = !isLoggedIn && !item.guestAllowed;
                return (
                  <button
                    key={item.name}
                    onClick={() => {
                      handleNavigation(item);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      location.pathname === item.path
                        ? 'text-red-600 bg-red-50'
                        : isDisabled
                        ? 'text-gray-400 cursor-not-allowed opacity-60'
                        : 'text-gray-600 hover:text-red-600 hover:bg-red-50'
                    }`}
                  >
                    <Icon size={18} />
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}
        </nav>
      )}

      {/* Profile Completion Banner */}
      {shouldShowBanner && (
        <CompleteProfileBanner
          onComplete={() => navigate('/onboarding')}
          onDismiss={() => setShowProfileBanner(false)}
        />
      )}

      {/* Main Content */}
      <main className="w-full">
        {children}
      </main>

      {/* Guest Prompt Modal */}
      <GuestPromptModal 
        isOpen={showGuestPrompt} 
        onClose={() => setShowGuestPrompt(false)} 
      />
    </div>
  );
};

export default Layout;
