
import React, { useState, useEffect } from 'react';
import { User, Heart, CheckSquare, Calendar, Pencil, LogOut, Settings, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import AvatarSelector from '@/components/AvatarSelector';

interface UserProfileData {
  fullName: string;
  phoneNumber: string;
  city: string;
  weddingDate: string;
  partnerName?: string;
  profilePicture?: string;
  allowVendorContact: boolean;
  weddingVenue?: string;
  guestCount?: string;
  budgetRange?: string;
}

const Profile = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfileData | null>(null);

  // Mock data - in a real app, this would come from state management
  const favoriteVendorsCount = 7;
  const completedTasksCount = 3;

  useEffect(() => {
    // Load profile data from localStorage (in real app, this would be from API/state)
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile));
    } else {
      // Fallback data if no profile saved
      setUserProfile({
        fullName: 'Sara Ahmed',
        phoneNumber: '+20 100 123 4567',
        city: 'cairo',
        weddingDate: '2024-09-15',
        partnerName: 'Ahmed Mohamed',
        profilePicture: '👰',
        allowVendorContact: true,
        weddingVenue: 'Four Seasons Hotel Cairo',
        guestCount: '101-200',
        budgetRange: '200,000 - 500,000 EGP'
      });
    }
  }, []);

  const handleEditProfile = () => {
    navigate('/onboarding');
  };

  const handleSignOut = () => {
    // Clear profile data and redirect
    localStorage.removeItem('userProfile');
    navigate('/login');
  };

  const formatWeddingDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const calculateDaysToWedding = (dateString: string) => {
    const weddingDate = new Date(dateString);
    const today = new Date();
    const diffTime = weddingDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  if (!userProfile) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-2xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Profile</h1>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleEditProfile}
            className="text-rose-500 hover:text-rose-600 hover:bg-rose-50"
          >
            <Pencil size={20} />
          </Button>
        </div>
        
        <div className="space-y-8">
          {/* Profile Header */}
          <div className="wedding-card p-8 text-center">
            <Avatar className="w-32 h-32 mx-auto mb-6">
              <AvatarImage src={userProfile.profilePicture?.startsWith('data:') ? userProfile.profilePicture : undefined} />
              <AvatarFallback className="bg-gradient-to-br from-rose-400 to-pink-500 text-white text-4xl">
                {userProfile.profilePicture?.startsWith('data:') ? '👤' : userProfile.profilePicture || '👤'}
              </AvatarFallback>
            </Avatar>
            
            <h2 className="text-3xl font-bold text-gray-800 mb-2">{userProfile.fullName}</h2>
            <p className="text-gray-600 mb-2 text-lg">{userProfile.phoneNumber}</p>
            <p className="text-rose-500 font-medium text-lg capitalize">{userProfile.city}</p>
            
            {userProfile.partnerName && (
              <p className="text-gray-600 mt-4 flex items-center justify-center gap-2">
                <Heart className="w-4 h-4 text-rose-500" />
                Partner: {userProfile.partnerName}
              </p>
            )}
          </div>

          {/* Contact Preferences */}
          <div className="wedding-card p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-3">
              <Shield className="w-5 h-5 text-rose-500" />
              Contact Preferences
            </h3>
            <div className="flex items-center gap-3">
              <Badge variant={userProfile.allowVendorContact ? "default" : "secondary"} className="px-3 py-1">
                {userProfile.allowVendorContact ? "✓ Vendors can contact me" : "✗ Vendors cannot contact me"}
              </Badge>
            </div>
          </div>

          {/* Wedding Information */}
          <div className="wedding-card p-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-3">
              <Heart className="w-6 h-6 text-rose-500" />
              Wedding Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="text-gray-600 text-lg">Wedding Date</Label>
                <p className="font-medium text-gray-800 text-xl">
                  {formatWeddingDate(userProfile.weddingDate)}
                </p>
              </div>
              <div>
                <Label className="text-gray-600 text-lg">Days Until Wedding</Label>
                <p className="font-medium text-rose-500 text-xl">
                  {calculateDaysToWedding(userProfile.weddingDate)} days to go!
                </p>
              </div>
              
              {userProfile.weddingVenue && (
                <div className="md:col-span-2">
                  <Label className="text-gray-600 text-lg">Venue</Label>
                  <p className="font-medium text-gray-800 text-xl">{userProfile.weddingVenue}</p>
                </div>
              )}
              
              {userProfile.guestCount && (
                <div>
                  <Label className="text-gray-600 text-lg">Guest Count</Label>
                  <p className="font-medium text-gray-800 text-xl">{userProfile.guestCount}</p>
                </div>
              )}
              
              {userProfile.budgetRange && (
                <div>
                  <Label className="text-gray-600 text-lg">Budget Range</Label>
                  <p className="font-medium text-gray-800 text-xl">{userProfile.budgetRange}</p>
                </div>
              )}
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button
              onClick={() => navigate('/favorites')}
              className="wedding-card p-6 text-center hover:shadow-lg transition-all duration-200"
            >
              <div className="text-3xl font-bold text-rose-500 mb-2">{favoriteVendorsCount}</div>
              <div className="text-gray-600 text-lg">Favorite Vendors</div>
            </button>
            
            <button
              onClick={() => navigate('/todo?tab=completed')}
              className="wedding-card p-6 text-center hover:shadow-lg transition-all duration-200"
            >
              <div className="text-3xl font-bold text-rose-500 mb-2">{completedTasksCount}</div>
              <div className="text-gray-600 text-lg">Tasks Complete</div>
            </button>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <Button 
              onClick={handleEditProfile}
              className="w-full bg-rose-500 hover:bg-rose-600 text-white py-3 text-lg flex items-center justify-center gap-2"
            >
              <Settings size={20} />
              Edit Profile
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full border-rose-200 text-rose-600 hover:bg-rose-50 py-3 text-lg"
            >
              Contact Support
            </Button>
            
            <Button 
              variant="outline" 
              onClick={handleSignOut}
              className="w-full border-gray-200 text-gray-600 hover:bg-gray-50 py-3 text-lg flex items-center justify-center gap-2"
            >
              <LogOut size={20} />
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
