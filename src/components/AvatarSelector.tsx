
import React from 'react';
import { Button } from '@/components/ui/button';

interface AvatarSelectorProps {
  selectedAvatar: string;
  onSelect: (avatar: string) => void;
}

const AvatarSelector = ({ selectedAvatar, onSelect }: AvatarSelectorProps) => {
  const avatars = [
    {
      id: 'bride',
      name: 'Bride',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b332c347?w=100&h=100&fit=crop&crop=face'
    },
    {
      id: 'groom',
      name: 'Groom',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
    },
    {
      id: 'planner',
      name: 'Planner',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face'
    },
    {
      id: 'couple1',
      name: 'Happy Couple',
      image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop&crop=faces'
    },
    {
      id: 'elegant',
      name: 'Elegant',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face'
    },
    {
      id: 'stylish',
      name: 'Stylish',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face'
    }
  ];

  return (
    <div>
      <h4 className="text-sm font-medium text-gray-700 mb-3">Choose your avatar</h4>
      <div className="grid grid-cols-3 gap-3">
        {avatars.map((avatar) => (
          <button
            key={avatar.id}
            onClick={() => onSelect(avatar.id)}
            className={`relative group ${
              selectedAvatar === avatar.id
                ? 'ring-2 ring-rose-500 ring-offset-2'
                : 'hover:ring-2 hover:ring-rose-300'
            } rounded-full transition-all`}
          >
            <img
              src={avatar.image}
              alt={avatar.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 rounded-full transition-all"></div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default AvatarSelector;
