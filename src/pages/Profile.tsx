
import React, { useState } from 'react';
import { User, Mail, Heart, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Header from '@/components/Header';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [userInfo, setUserInfo] = useState({
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    role: 'Bride',
    weddingDate: '2024-09-15'
  });

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to a backend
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
      
      <div className="px-4 py-6 max-w-md mx-auto space-y-6">
        {/* Profile Header */}
        <div className="wedding-card p-6 text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="w-12 h-12 text-white" />
          </div>
          {isEditing ? (
            <div className="space-y-4">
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
              <Button onClick={handleSave} className="bg-rose-500 hover:bg-rose-600 text-white">
                Save Changes
              </Button>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">{userInfo.name}</h2>
              <p className="text-gray-600 mb-1">{userInfo.email}</p>
              <p className="text-rose-500 font-medium">{userInfo.role}</p>
            </>
          )}
        </div>

        {/* Wedding Info */}
        <div className="wedding-card p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-500" />
            Wedding Information
          </h3>
          <div className="space-y-3">
            <div>
              <Label className="text-sm text-gray-600">Wedding Date</Label>
              <p className="font-medium text-gray-800">September 15, 2024</p>
            </div>
            <div>
              <Label className="text-sm text-gray-600">Days Until Wedding</Label>
              <p className="font-medium text-rose-500">127 days to go!</p>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="wedding-card p-4 text-center">
            <div className="text-2xl font-bold text-rose-500 mb-1">12</div>
            <div className="text-sm text-gray-600">Saved Vendors</div>
          </div>
          <div className="wedding-card p-4 text-center">
            <div className="text-2xl font-bold text-rose-500 mb-1">8</div>
            <div className="text-sm text-gray-600">Tasks Complete</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button 
            variant="outline" 
            className="w-full border-rose-200 text-rose-600 hover:bg-rose-50"
          >
            <Mail className="w-4 h-4 mr-2" />
            Contact Support
          </Button>
          <Button 
            variant="outline" 
            className="w-full border-gray-200 text-gray-600 hover:bg-gray-50"
          >
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
