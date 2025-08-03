
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

interface SuggestVendorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SuggestVendorModal = ({ isOpen, onClose }: SuggestVendorModalProps) => {
  const [formData, setFormData] = useState({
    vendorName: '',
    category: '',
    customCategory: '',
    facebook: '',
    instagram: '',
    website: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const categories = [
    'Dress Designer',
    'Veil Designer', 
    'Makeup Artist',
    'Hair Stylist',
    'Wedding Planner',
    'Photographer',
    'Florist',
    'Caterer',
    'DJ',
    'Venue',
    'Jewelry Designer',
    'Shoe Designer',
    'Videographer',
    'Transportation',
    'Decoration',
    'Other'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.vendorName || !formData.category) {
      toast({
        title: "Missing Information",
        description: "Please fill in vendor name and category",
        variant: "destructive"
      });
      return;
    }

    if (formData.category === 'Other' && !formData.customCategory.trim()) {
      toast({
        title: "Missing Information",
        description: "Please enter a custom category name",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate submission
    setTimeout(() => {
      toast({
        title: "✨ Thank you for your suggestion!",
        description: "We'll review your vendor suggestion and add it to our platform soon.",
      });
      
      // Reset form and close modal
      setFormData({
        vendorName: '',
        category: '',
        customCategory: '',
        facebook: '',
        instagram: '',
        website: ''
      });
      setIsSubmitting(false);
      onClose();
    }, 1000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-900 text-center mb-4">
            💕 Suggest a Vendor
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Vendor Name *
            </label>
            <Input
              value={formData.vendorName}
              onChange={(e) => handleInputChange('vendorName', e.target.value)}
              placeholder="Enter vendor name"
              className="border-pink-200 focus:border-red-400 focus:ring-red-400"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category *
            </label>
            <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
              <SelectTrigger className="border-pink-200 focus:border-red-400 focus:ring-red-400">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {formData.category === 'Other' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter Custom Category Name *
              </label>
              <Input
                value={formData.customCategory}
                onChange={(e) => handleInputChange('customCategory', e.target.value)}
                placeholder="Enter custom category"
                className="border-pink-200 focus:border-red-400 focus:ring-red-400"
                required
              />
            </div>
          )}

          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              Links (Optional)
            </label>
            
            <Input
              value={formData.facebook}
              onChange={(e) => handleInputChange('facebook', e.target.value)}
              placeholder="Facebook URL"
              className="border-pink-200 focus:border-red-400 focus:ring-red-400"
            />
            
            <Input
              value={formData.instagram}
              onChange={(e) => handleInputChange('instagram', e.target.value)}
              placeholder="Instagram URL"
              className="border-pink-200 focus:border-red-400 focus:ring-red-400"
            />
            
            <Input
              value={formData.website}
              onChange={(e) => handleInputChange('website', e.target.value)}
              placeholder="Website URL"
              className="border-pink-200 focus:border-red-400 focus:ring-red-400"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 border-pink-200 hover:border-red-300 hover:bg-red-50"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white"
            >
              {isSubmitting ? 'Submitting...' : 'Suggest'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default SuggestVendorModal;
