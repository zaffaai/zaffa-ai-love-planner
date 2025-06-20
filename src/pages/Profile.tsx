
import React, { useState } from 'react';
import { User, Mail, Heart, Settings, Calendar, UserCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Header from '@/components/Header';
import AvatarSelector from '@/components/AvatarSelector';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [userInfo, setUserInfo] = useState({
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    role: 'Bride',
    weddingDate: '2024-09-15',
    avatar: 'bride'
  });

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to a backend
  };

  const getAvatarImage = (avatarId: string) => {
    const avatarMap: { [key: string]: string } = {
      'bride': 'https://images.unsplash.com/photo-1494790108755-2616b332c347?w=150&h=150&fit=crop&crop=face',
      'groom': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      'planner': 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face',
      'couple1': 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&h=150&fit=crop&crop=faces',
      'elegant': 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
      'stylish': 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face'
    };
    return avatarMap[avatarId] || avatarMap['bride'];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-50">
      <Header 
        title="Profile" 
        rightElement={
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsEditing(!isEditing)}
            className="text-rose-500 hover:text-rose-600 hover:bg-rose-50"
          >
            <Settings size={20} />
          </Button>
        }
      />
      
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Header */}
            <div className="wedding-card p-6 text-center">
              <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-4 border-4 border-rose-100">
                <img
                  src={getAvatarImage(userInfo.avatar)}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {isEditing ? (
                <div className="space-y-4">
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
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">{userInfo.name}</h2>
                  <p className="text-gray-600 mb-1">{userInfo.email}</p>
                  <p className="text-rose-500 font-medium">{userInfo.role}</p>
                </>
              )}
            </div>

            {/* Wedding & Role Info */}
            <div className="wedding-card p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-500" />
                Wedding Details
              </h3>
              
              {isEditing ? (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="role">Role</Label>
                    <Select value={userInfo.role} onValueChange={(value) => setUserInfo({...userInfo, role: value})}>
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Bride">Bride</SelectItem>
                        <SelectItem value="Groom">Groom</SelectItem>
                        <SelectItem value="Wedding Planner">Wedding Planner</SelectItem>
                        <SelectItem value="Family Member">Family Member</SelectItem>
                        <SelectItem value="Friend">Friend</SelectItem>
                      </SelectContent>
                    </Select>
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
                  <Button onClick={handleSave} className="w-full bg-rose-500 hover:bg-rose-600 text-white">
                    Save Changes
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <UserCheck className="w-5 h-5 text-rose-400" />
                    <div>
                      <Label className="text-sm text-gray-600">Role</Label>
                      <p className="font-medium text-gray-800">{userInfo.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-rose-400" />
                    <div>
                      <Label className="text-sm text-gray-600">Wedding Date</Label>
                      <p className="font-medium text-gray-800">
                        {new Date(userInfo.weddingDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-gray-100">
                    <Label className="text-sm text-gray-600">Days Until Wedding</Label>
                    <p className="font-medium text-rose-500">127 days to go!</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Columns - Statistics & Actions */}
          <div className="lg:col-span-2 space-y-6">
            {/* Statistics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="wedding-card p-6 text-center">
                <div className="text-3xl font-bold text-rose-500 mb-2">12</div>
                <div className="text-sm text-gray-600">Saved Vendors</div>
              </div>
              <div className="wedding-card p-6 text-center">
                <div className="text-3xl font-bold text-rose-500 mb-2">8</div>
                <div className="text-sm text-gray-600">Tasks Complete</div>
              </div>
              <div className="wedding-card p-6 text-center">
                <div className="text-3xl font-bold text-rose-500 mb-2">15</div>
                <div className="text-sm text-gray-600">Vendors Viewed</div>
              </div>
              <div className="wedding-card p-6 text-center">
                <div className="text-3xl font-bold text-rose-500 mb-2">3</div>
                <div className="text-sm text-gray-600">Categories Explored</div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="wedding-card p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button 
                  variant="outline" 
                  className="flex items-center justify-center gap-2 h-12 border-rose-200 text-rose-600 hover:bg-rose-50"
                >
                  <Heart className="w-5 h-5" />
                  View Favorites
                </Button>
                <Button 
                  variant="outline" 
                  className="flex items-center justify-center gap-2 h-12 border-rose-200 text-rose-600 hover:bg-rose-50"
                >
                  <Calendar className="w-5 h-5" />
                  Manage Tasks
                </Button>
                <Button 
                  variant="outline" 
                  className="flex items-center justify-center gap-2 h-12 border-rose-200 text-rose-600 hover:bg-rose-50"
                >
                  <Mail className="w-5 h-5" />
                  Contact Support
                </Button>
                <Button 
                  variant="outline" 
                  className="flex items-center justify-center gap-2 h-12 border-gray-200 text-gray-600 hover:bg-gray-50"
                >
                  <User className="w-5 h-5" />
                  Account Settings
                </Button>
              </div>
            </div>

            {/* Account Actions */}
            <div className="wedding-card p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Account</h3>
              <div className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start border-gray-200 text-gray-600 hover:bg-gray-50"
                >
                  Privacy Settings
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start border-gray-200 text-gray-600 hover:bg-gray-50"
                >
                  Notification Preferences
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start border-red-200 text-red-600 hover:bg-red-50"
                >
                  Sign Out
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
