
import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface VendorEndorsementProps {
  vendorId: number;
  vendorName: string;
}

const VendorEndorsement = ({ vendorId, vendorName }: VendorEndorsementProps) => {
  const [isEndorsed, setIsEndorsed] = useState(false);
  const [endorsementCount, setEndorsementCount] = useState(12);
  const { toast } = useToast();

  const handleEndorse = () => {
    if (isEndorsed) {
      setIsEndorsed(false);
      setEndorsementCount(prev => prev - 1);
      toast({
        title: "Support removed",
        description: `You've removed your support for ${vendorName}`,
      });
    } else {
      setIsEndorsed(true);
      setEndorsementCount(prev => prev + 1);
      toast({
        title: "💕 Thank you for your support!",
        description: `Your endorsement helps ${vendorName} grow their business`,
      });
    }
  };

  return (
    <div className="wedding-card p-6 text-center">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Support This Vendor</h3>
      
      <div className="flex flex-col items-center gap-4">
        <Button
          onClick={handleEndorse}
          variant={isEndorsed ? "default" : "outline"}
          className={`px-8 py-3 text-lg ${
            isEndorsed 
              ? 'bg-red-600 hover:bg-red-700 text-white' 
              : 'border-red-200 hover:border-red-300 hover:bg-red-50 text-red-600'
          }`}
        >
          <Heart size={20} className={`mr-2 ${isEndorsed ? 'fill-current' : ''}`} />
          {isEndorsed ? 'Supported' : 'Support Vendor'}
        </Button>
        
        <div className="flex items-center gap-2 text-gray-600">
          <span className="text-2xl">🌟</span>
          <span className="text-lg">
            {endorsementCount} people supported this vendor
          </span>
        </div>
      </div>
    </div>
  );
};

export default VendorEndorsement;
