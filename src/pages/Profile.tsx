
import React, { useState } from 'react';
import { User, Heart, Settings, CheckSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useNavigate } from 'react-router-dom';
import AvatarSelector from '@/components/AvatarSelector';

const Profile = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [userInfo, setUserInfo] = useState({
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    role: 'Bride',
    weddingDate: '2024-09-15',
    avatar: 'bride'
  });

  // Mock data - in a real app, this would come from state management
  const favoriteVendorsCount = 2; // This should match Favorites page
  const completedTasksCount = 8; // This should match TodoList page

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to a backend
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
            <Settings size={20} />
            <span className="ml-2">Edit</span>
          </Button>
        </div>
        
        <div className="space-y-8">
          {/* Profile Header */}
          <div className="wedding-card p-8 text-center">
            <div className="w-32 h-32 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6 text-6xl">
              {getAvatarEmoji(userInfo.avatar)}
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
                  <Input
                    id="role"
                    value={userInfo.role}
                    onChange={(e) => setUserInfo({...userInfo, role: e.target.value})}
                    className="mt-1"
                  />
                </div>
                
                <div>
                  <Label htmlFor="weddingDate">Wedding Date</Label>
                  <Input
                    id="weddingDate"
                    type="date"
                    value={userInfo.weddingDate}
                    onChange={(e) => setUserInfo({...userInfo, weddingDate: e.target.value})}
                    className="mt-1"
                  />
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
                <p className="font-medium text-rose-500 text-xl">127 days to go!</p>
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
              onClick={() => navigate('/todo')}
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
              className="w-full border-gray-200 text-gray-600 hover:bg-gray-50 py-3 text-lg"
            >
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
