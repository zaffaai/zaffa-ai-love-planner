
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Heart, Home, Search, Star, User, Gift, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CompleteProfileBanner from './CompleteProfileBanner';
import GuestPromptModal from './GuestPromptModal';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showProfileBanner, setShowProfileBanner] = useState(true);
  const [showGuestModal, setShowGuestModal] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const hideNavigation = location.pathname === '/login' || location.pathname === '/signup' || location.pathname === '/onboarding';

  // Mock user authentication state - in real app, this would come from auth context
  const isLoggedIn = false; // Set to false to simulate guest view
  const isProfileComplete = true; // Mock profile completion status
  
  const shouldShowBanner = isLoggedIn && !isProfileComplete && showProfileBanner && (location.pathname === '/' || location.pathname === '/profile');

  const navigationItems = [
    { name: 'Home', path: '/', icon: Home, guestAllowed: true },
    { name: 'Explore', path: '/explore', icon: Search, guestAllowed: true },
    { name: 'Wishes & Wants', path: '/wishes', icon: Gift, guestAllowed: false },
    { name: 'Chat with Nour', path: '/nour', icon: MessageCircle, guestAllowed: false },
    { name: 'Favorites', path: '/favorites', icon: Star, guestAllowed: false },
    { name: 'Profile', path: '/profile', icon: User, guestAllowed: false },
  ];

  const handleNavigation = (item: any) => {
    if (!isLoggedIn && !item.guestAllowed) {
      setShowGuestModal(true);
      return;
    }
    navigate(item.path);
    setMobileMenuOpen(false);
  };

  const handleGuestLogin = () => {
    setShowGuestModal(false);
    navigate('/login');
  };

  const handleGuestSignup = () => {
    setShowGuestModal(false);
    navigate('/signup');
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
      {/* Top Navigation Bar */}
      <nav className="bg-white/95 backdrop-blur-sm border-b border-pink-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
              <Heart className="w-8 h-8 text-red-600" />
              <span className="text-xl font-bold text-gray-900">Zaffa AI</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isAccessible = isLoggedIn || item.guestAllowed;
                return (
                  <button
                    key={item.name}
                    onClick={() => handleNavigation(item)}
                    disabled={!isAccessible}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      location.pathname === item.path
                        ? 'text-red-600 bg-red-50'
                        : isAccessible
                        ? 'text-gray-600 hover:text-red-600 hover:bg-red-50'
                        : 'text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <Icon size={18} />
                    {item.name}
                  </button>
                );
              })}
            </div>

            {/* Desktop Auth Buttons for Guests */}
            {!isLoggedIn && (
              <div className="hidden md:flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate('/login')}
                  className="border-red-200 text-red-600 hover:bg-red-50"
                >
                  Sign In
                </Button>
                <Button
                  size="sm"
                  onClick={() => navigate('/signup')}
                  className="bg-red-600 hover:bg-red-700"
                >
                  Sign Up
                </Button>
              </div>
            )}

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
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-pink-100">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isAccessible = isLoggedIn || item.guestAllowed;
                return (
                  <button
                    key={item.name}
                    onClick={() => handleNavigation(item)}
                    disabled={!isAccessible}
                    className={`flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      location.pathname === item.path
                        ? 'text-red-600 bg-red-50'
                        : isAccessible
                        ? 'text-gray-600 hover:text-red-600 hover:bg-red-50'
                        : 'text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <Icon size={18} />
                    {item.name}
                  </button>
                );
              })}
              
              {/* Mobile Auth Buttons for Guests */}
              {!isLoggedIn && (
                <div className="pt-4 border-t border-gray-200 mt-4 space-y-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      navigate('/login');
                    }}
                    className="w-full border-red-200 text-red-600 hover:bg-red-50"
                  >
                    Sign In
                  </Button>
                  <Button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      navigate('/signup');
                    }}
                    className="w-full bg-red-600 hover:bg-red-700"
                  >
                    Sign Up
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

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
        isOpen={showGuestModal}
        onClose={() => setShowGuestModal(false)}
        onLogin={handleGuestLogin}
        onSignup={handleGuestSignup}
      />
    </div>
  );
};

export default Layout;
