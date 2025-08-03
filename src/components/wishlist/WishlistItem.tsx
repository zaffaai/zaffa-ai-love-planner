
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Edit, Trash2, Gift, DollarSign, CheckCircle, ExternalLink } from 'lucide-react';

interface Contributor {
  id: string;
  name: string;
  message?: string;
  amount?: number;
  date: string;
  instapayUsername?: string;
}

interface GiftItem {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
  imageFile?: File;
  priority: 'Low' | 'Medium' | 'High';
  isClaimable: boolean;
  isContributable: boolean;
  isClaimed: boolean;
  isCompleted?: boolean;
  goalAmount?: number;
  currentAmount?: number;
  contributors: Contributor[];
  instapayUsername?: string;
  mobileNumber?: string;
  externalLink?: string;
  createdBy?: string;
}

interface WishlistItemProps {
  item: GiftItem;
  currentUserId?: string;
  onEdit: (item: GiftItem) => void;
  onDelete: (id: string) => void;
  onClaim: (item: GiftItem) => void;
  onContribute: (item: GiftItem) => void;
  onMarkComplete?: (id: string) => void;
}

const WishlistItem = ({ item, currentUserId, onEdit, onDelete, onClaim, onContribute, onMarkComplete }: WishlistItemProps) => {
  const priorityColors = {
    Low: 'bg-gray-100 text-gray-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    High: 'bg-red-100 text-red-800'
  };

  const getImageUrl = (item: GiftItem) => {
    if (item.imageFile) {
      return URL.createObjectURL(item.imageFile);
    }
    return item.imageUrl;
  };

  const isOwner = currentUserId && item.createdBy === currentUserId;
  const imageUrl = getImageUrl(item);

  return (
    <div className={`wedding-card p-6 ${item.isCompleted ? 'opacity-75 bg-gray-50' : ''}`}>
      {imageUrl && (
        <div className="relative mb-4">
          <img 
            src={imageUrl} 
            alt={item.name} 
            className={`w-full h-48 object-cover rounded-md ${item.isCompleted ? 'grayscale' : ''}`} 
          />
          <Badge className={`absolute top-2 right-2 rounded-full px-2.5 py-0.5 shadow-md ${priorityColors[item.priority]}`}>
            {item.priority}
          </Badge>
          {item.isCompleted && (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20 rounded-md">
              <CheckCircle className="w-12 h-12 text-green-500 bg-white rounded-full p-1" />
            </div>
          )}
        </div>
      )}
      
      {!imageUrl && (
        <div className="mb-4 flex items-center gap-2">
          <Badge className={`rounded-full px-2.5 py-0.5 shadow-md ${priorityColors[item.priority]}`}>
            {item.priority}
          </Badge>
          {item.isCompleted && (
            <CheckCircle className="w-5 h-5 text-green-500" />
          )}
        </div>
      )}
      
      <div className="flex items-start justify-between mb-2">
        <h2 className={`text-xl font-semibold text-gray-800 ${item.isCompleted ? 'line-through text-gray-500' : ''}`}>
          {item.isCompleted && '✅ '}{item.name}
        </h2>
        {item.isClaimed && (
          <Badge className="bg-green-100 text-green-800 rounded-full px-2.5 py-0.5">
            <CheckCircle className="w-4 h-4 mr-1" />
            Claimed
          </Badge>
        )}
      </div>
      
      <p className="text-gray-600 mb-4">{item.description}</p>

      {item.externalLink && (
        <div className="mb-4">
          <a
            href={item.externalLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm"
          >
            <ExternalLink className="w-4 h-4 mr-1" />
            View Item
          </a>
        </div>
      )}

      {item.isContributable && (
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-1">
            <span>Progress</span>
            <span>EGP {item.currentAmount || 0} / {item.goalAmount}</span>
          </div>
          <Progress value={(item.currentAmount || 0) / (item.goalAmount || 1) * 100} className="h-2 mb-2" />
          <p className="text-xs text-gray-500">
            EGP {item.goalAmount! - (item.currentAmount || 0)} remaining
          </p>
        </div>
      )}

      {/* Contributions Section */}
      <div className="mb-4">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Contributions</h3>
        {item.contributors.length > 0 ? (
          <div className="space-y-2">
            {item.contributors.map((contributor) => (
              <div key={contributor.id} className="text-sm bg-gray-50 p-2 rounded">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-medium">{contributor.name}</span>
                  {contributor.amount && <span className="text-gray-600">EGP {contributor.amount}</span>}
                </div>
                {contributor.instapayUsername && (
                  <div className="text-xs text-gray-500">
                    Instapay: {contributor.instapayUsername}
                  </div>
                )}
                {contributor.message && (
                  <div className="text-xs text-gray-500 italic mt-1">
                    "{contributor.message}"
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-sm">No contributions yet.</p>
        )}
      </div>

      <div className="flex flex-wrap gap-2 justify-between items-start">
        {isOwner ? (
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="outline"
              className="text-gray-500 hover:text-gray-700 border-gray-200"
              onClick={() => onEdit(item)}
              disabled={item.isCompleted}
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="text-red-500 hover:text-red-700 border-gray-200"
              onClick={() => onDelete(item.id)}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
            {!item.isCompleted && onMarkComplete && (
              <Button
                size="sm"
                variant="outline"
                className="text-green-600 hover:text-green-700 border-gray-200"
                onClick={() => onMarkComplete(item.id)}
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Mark Complete
              </Button>
            )}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {item.isClaimable && !item.isClaimed && !item.isCompleted && (
              <Button 
                size="sm" 
                onClick={() => onClaim(item)} 
                className="bg-red-600 hover:bg-red-700"
              >
                <Gift className="w-4 h-4 mr-2" />
                Claim
              </Button>
            )}
            {item.isContributable && !item.isCompleted && (
              <Button 
                size="sm" 
                onClick={() => onContribute(item)} 
                className="bg-blue-600 hover:bg-blue-700"
              >
                <DollarSign className="w-4 h-4 mr-2" />
                Contribute
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistItem;
