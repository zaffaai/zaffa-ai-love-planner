
import React from 'react';
import { Button } from '@/components/ui/button';

interface AvatarSelectorProps {
  selectedAvatar: string;
  onSelect: (avatar: string) => void;
}

const AvatarSelector = ({ selectedAvatar, onSelect }: AvatarSelectorProps) => {
  const avatars = [
    { id: 'bride', emoji: '👰', label: 'Bride' },
    { id: 'groom', emoji: '🤵', label: 'Groom' },
    { id: 'planner', emoji: '📋', label: 'Planner' },
    { id: 'woman', emoji: '👩', label: 'Woman' },
    { id: 'man', emoji: '👨', label: 'Man' },
    { id: 'couple', emoji: '💑', label: 'Couple' },
  ];

  return (
    <div className="space-y-4">
      <h4 className="text-sm font-medium text-gray-700">Choose Your Avatar</h4>
      <div className="grid grid-cols-3 gap-3">
        {avatars.map((avatar) => (
          <Button
            key={avatar.id}
            variant={selectedAvatar === avatar.id ? "default" : "outline"}
            onClick={() => onSelect(avatar.id)}
            className={`h-20 flex flex-col items-center gap-2 ${
              selectedAvatar === avatar.id
                ? 'bg-rose-500 hover:bg-rose-600 text-white border-rose-500'
                : 'border-pink-200 hover:border-rose-300 hover:bg-rose-50'
            }`}
          >
            <span className="text-2xl">{avatar.emoji}</span>
            <span className="text-xs">{avatar.label}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default AvatarSelector;
