
import React, { useState } from 'react';
import { User, Heart, CheckSquare, Calendar, Pencil, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import AvatarSelector from '@/components/AvatarSelector';

const Profile = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [userInfo, setUserInfo] = useState({
    name: 'Noreen Ahmed',
    email: 'noreen.ahmed@email.com',
    role: 'Bride',
    weddingDate: '2025-07-23',
    avatar: 'bride'
  });

  // Mock data - in a real app, this would come from state management
  const favoriteVendorsCount = 7;
  const completedTasksCount = 3;

  const roleOptions = [
    'Bride',
    'Groom', 
    'Best Man',
    'Bridesmaid',
    'Maid of Honor',
    'Usher',
    'Planner',
    'Family Friend',
    'Friend',
    'Family Member'
  ];

  const handleSave = () => {
    setIsEditing(false);
    toast({
      title: "Profile Updated",
      description: "Your profile has been successfully updated.",
    });
  };

  const handleSignOut = () => {
    toast({
      title: "Signed Out",
      description: "You have been successfully signed out.",
    });
    // In a real app, this would clear auth state
    navigate('/explore'); // Redirect to guest view
  };

  const getAvatarEmoji = (avatarId: string) => {
    const avatarMap: { [key: string]: string } = {
      bride: '👰',
      groom: '🤵',
      planner: '📋',
      woman: '👩',
      man: '👨',
      couple: '💑'
    };
    return avatarMap[avatarId] || '👤';
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-2xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Profile</h1>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsEditing(!isEditing)}
            className="text-rose-500 hover:text-rose-600 hover:bg-rose-50"
          >
            <Pencil size={20} />
          </Button>
        </div>
        
        <div className="space-y-8">
          {/* Profile Header */}
          <div className="wedding-card p-8 text-center">
            <div className="w-32 h-32 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full overflow-hidden mx-auto mb-6">
              {/* Realistic Egyptian bride photo */}
              <img 
                src="https://images.unsplash.com/photo-1494790108755-2616c75896ce?w=128&h=128&fit=crop&crop=face&q=80"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            
            {isEditing ? (
              <div className="space-y-6 max-w-md mx-auto">
                <AvatarSelector
                  selectedAvatar={userInfo.avatar}
                  onSelect={(avatar) => setUserInfo({...userInfo, avatar})}
                />
                
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={userInfo.name}
                    onChange={(e) => setUserInfo({...userInfo, name: e.target.value})}
                    className="mt-1"
                  />
                </div>
                
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={userInfo.email}
                    onChange={(e) => setUserInfo({...userInfo, email: e.target.value})}
                    className="mt-1"
                  />
                </div>
                
                <div>
                  <Label htmlFor="role">Role</Label>
                  <Select value={userInfo.role} onValueChange={(value) => setUserInfo({...userInfo, role: value})}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roleOptions.map((role) => (
                        <SelectItem key={role} value={role}>
                          {role}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="weddingDate">Wedding Date</Label>
                  <div className="relative mt-1">
                    <Input
                      id="weddingDate"
                      type="date"
                      value={userInfo.weddingDate}
                      onChange={(e) => setUserInfo({...userInfo, weddingDate: e.target.value})}
                      className="pr-10"
                    />
                    <Calendar size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  </div>
                </div>
                
                <Button onClick={handleSave} className="bg-rose-500 hover:bg-rose-600 text-white w-full">
                  Save Changes
                </Button>
              </div>
            ) : (
              <>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">{userInfo.name}</h2>
                <p className="text-gray-600 mb-2 text-lg">{userInfo.email}</p>
                <p className="text-rose-500 font-medium text-lg">{userInfo.role}</p>
              </>
            )}
          </div>

          {/* Wedding Info */}
          <div className="wedding-card p-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-3">
              <Heart className="w-6 h-6 text-rose-500" />
              Wedding Information
            </h3>
            <div className="space-y-4">
              <div>
                <Label className="text-gray-600 text-lg">Wedding Date</Label>
                <p className="font-medium text-gray-800 text-xl">
                  {new Date(userInfo.weddingDate).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
              <div>
                <Label className="text-gray-600 text-lg">Days Until Wedding</Label>
                <p className="font-medium text-rose-500 text-xl">18 days to go!</p>
              </div>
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
              <LogOut size={18} />
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
