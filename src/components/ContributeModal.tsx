
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';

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
  goalAmount?: number;
  contributors: Contributor[];
  instapayUsername?: string;
  mobileNumber?: string;
  [key: string]: any;
}

interface ContributeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onContribute: (itemId: string, contributorName: string, amount: number, message?: string, instapayUsername?: string) => void;
  item: GiftItem | null;
}

const ContributeModal = ({ isOpen, onClose, onContribute, item }: ContributeModalProps) => {
  const [contributorName, setContributorName] = useState('');
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [instapayUsername, setInstapayUsername] = useState('');

  const handleSubmit = () => {
    if (!contributorName.trim() || !amount.trim()) return;
    
    const contributionAmount = parseFloat(amount);
    if (contributionAmount <= 0) return;
    
    onContribute(item!.id, contributorName, contributionAmount, message || undefined, instapayUsername || undefined);
    
    // Reset form
    setContributorName('');
    setAmount('');
    setMessage('');
    setInstapayUsername('');
    onClose();
  };

  const handleClose = () => {
    setContributorName('');
    setAmount('');
    setMessage('');
    setInstapayUsername('');
    onClose();
  };

  if (!item) return null;

  const totalContributed = item.contributors.reduce((sum, contributor) => sum + (contributor.amount || 0), 0);
  const remainingAmount = (item.goalAmount || 0) - totalContributed;
  const progressPercentage = item.goalAmount ? (totalContributed / item.goalAmount) * 100 : 0;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Contribute to: {item.name}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="bg-blue-50 p-3 rounded-lg">
            <div className="flex justify-between text-sm mb-2">
              <span>Progress</span>
              <span>EGP {totalContributed} / {item.goalAmount}</span>
            </div>
            <Progress value={progressPercentage} className="h-2 mb-2" />
            <p className="text-xs text-gray-600">
              EGP {remainingAmount} remaining to reach the goal
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Your Full Name *
            </label>
            <Input
              value={contributorName}
              onChange={(e) => setContributorName(e.target.value)}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contribution Amount (EGP) *
            </label>
            <Input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="100"
              min="1"
              max={remainingAmount}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Your Instapay Username (Optional)
            </label>
            <Input
              value={instapayUsername}
              onChange={(e) => setInstapayUsername(e.target.value)}
              placeholder="Enter your Instapay username"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Optional Message
            </label>
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Leave a sweet message for the couple..."
              rows={3}
            />
          </div>

          {/* Payment Information */}
          <div className="bg-yellow-50 p-3 rounded-lg">
            <p className="text-sm font-medium text-gray-700 mb-2">Payment Information:</p>
            {item.instapayUsername && (
              <p className="text-sm text-gray-600">InstaPay: {item.instapayUsername}</p>
            )}
            {item.mobileNumber && (
              <p className="text-sm text-gray-600">Mobile: {item.mobileNumber}</p>
            )}
            <p className="text-xs text-gray-500 mt-2">
              Please send your contribution and click "I Contributed" below.
            </p>
          </div>

          <div className="flex gap-2 pt-4">
            <Button 
              onClick={handleSubmit}
              disabled={!contributorName.trim() || !amount.trim() || parseFloat(amount) <= 0}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              I Contributed
            </Button>
            <Button variant="outline" onClick={handleClose} className="flex-1">
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ContributeModal;
