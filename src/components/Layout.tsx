
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Heart, Home, Search, Star, User, Gift, MessageCircle, Users, FileText, Users2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import CompleteProfileBanner from './CompleteProfileBanner';
import GuestPromptModal from './GuestPromptModal';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/AppSidebar';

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
    { name: 'Invitations', path: '/invitations', icon: FileText, guestAllowed: false },
    { name: 'Guest List', path: '/guest-list', icon: Users, guestAllowed: false },
    { name: 'Community', path: '/community', icon: Users2, guestAllowed: false },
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
      <div className="min-h-screen bg-background">
        {children}
      </div>
    );
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        {/* Guest Header for Shared Wishlist */}
        {showGuestHeader ? (
          <div className="flex-1">
            <nav className="bg-card/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                  {/* Logo */}
                  <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
                    <img 
                      src="/lovable-uploads/b612e1f4-7718-472a-8702-9ffa932b7195.png" 
                      alt="Zaffa"
                      className="w-8 h-8 object-contain"
                    />
                    <span className="text-xl font-bold text-foreground">Zaffa AI</span>
                  </div>

                  {/* Registry Search (Mobile Hidden) */}
                  <div className="hidden md:block flex-1 max-w-md mx-8">
                    <form onSubmit={handleRegistrySearch}>
                      <Input
                        value={registrySearch}
                        onChange={(e) => setRegistrySearch(e.target.value)}
                        placeholder="Enter Registry ID (e.g., #ZAF-4832)"
                        className="w-full"
                      />
                    </form>
                  </div>

                  {/* Login/Signup Buttons */}
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      onClick={() => navigate(`/login?returnTo=${encodeURIComponent(location.pathname)}`)}
                    >
                      Login
                    </Button>
                    <Button
                      onClick={() => navigate(`/signup?returnTo=${encodeURIComponent(location.pathname)}`)}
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
                      className="w-full"
                    />
                  </form>
                </div>
              </div>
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
          </div>
        ) : (
          <>
            {/* Sidebar */}
            <AppSidebar 
              navigationItems={navigationItems}
              isLoggedIn={isLoggedIn}
              onNavigation={handleNavigation}
            />
            
            {/* Main Content Area */}
            <div className="flex-1 flex flex-col">
              {/* Header with sidebar trigger and search */}
              <header className="h-16 flex items-center justify-between px-6 border-b bg-card/95 backdrop-blur-sm sticky top-0 z-40">
                <div className="flex items-center gap-4">
                  <SidebarTrigger />
                  <div className="hidden lg:block flex-1 max-w-sm">
                    <form onSubmit={handleRegistrySearch}>
                      <Input
                        value={registrySearch}
                        onChange={(e) => setRegistrySearch(e.target.value)}
                        placeholder="Search Registry ID"
                        className="w-full"
                      />
                    </form>
                  </div>
                </div>
                
                {/* Mobile Registry Search */}
                <div className="lg:hidden flex-1 max-w-sm ml-4">
                  <form onSubmit={handleRegistrySearch}>
                    <Input
                      value={registrySearch}
                      onChange={(e) => setRegistrySearch(e.target.value)}
                      placeholder="Search Registry ID"
                      className="w-full"
                    />
                  </form>
                </div>
              </header>

              {/* Profile Completion Banner */}
              {shouldShowBanner && (
                <CompleteProfileBanner
                  onComplete={() => navigate('/onboarding')}
                  onDismiss={() => setShowProfileBanner(false)}
                />
              )}

              {/* Main Content */}
              <main className="flex-1 p-6">
                {children}
              </main>
            </div>
          </>
        )}

        {/* Guest Prompt Modal */}
        <GuestPromptModal 
          isOpen={showGuestPrompt} 
          onClose={() => setShowGuestPrompt(false)} 
        />
      </div>
    </SidebarProvider>
  );
};

export default Layout;
