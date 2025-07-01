
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Upload, Heart, MapPin, Calendar, Palette, DollarSign } from 'lucide-react';

const Services = () => {
  const [formData, setFormData] = useState({
    couplePhoto: null as File | null,
    weddingDate: '',
    venue: '',
    personalNote: '',
    selectedColors: [] as string[]
  });
  const [isPaid, setIsPaid] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const colorOptions = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
    '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9',
    '#F8C471', '#82E0AA', '#F1948A', '#85C1E9', '#D2B4DE'
  ];

  const handleColorSelect = (color: string) => {
    if (formData.selectedColors.includes(color)) {
      setFormData({
        ...formData,
        selectedColors: formData.selectedColors.filter(c => c !== color)
      });
    } else if (formData.selectedColors.length < 5) {
      setFormData({
        ...formData,
        selectedColors: [...formData.selectedColors, color]
      });
    } else {
      toast({
        title: "Color limit reached",
        description: "You can select up to 5 colors maximum",
        variant: "destructive"
      });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, couplePhoto: file });
    }
  };

  const handlePayment = () => {
    // Simulate payment process
    toast({
      title: "Payment Successful!",
      description: "You've unlocked the custom invitation service for 200 EGP",
    });
    setIsPaid(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.weddingDate || !formData.venue) {
      toast({
        title: "Missing Information",
        description: "Please fill in the wedding date and venue",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Request Submitted!",
      description: "We'll get back to you with your custom invitation soon",
    });
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50">
      <div className="max-w-2xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Custom Wedding Invitations</h1>
          <p className="text-gray-600">Create beautiful, personalized invitations for your special day</p>
        </div>

        {/* Payment Status */}
        {!isPaid && (
          <div className="wedding-card p-6 mb-6 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <DollarSign className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Unlock Custom Invitations</h3>
            <p className="text-gray-600 mb-4">
              Get personalized wedding invitations designed just for you
            </p>
            <Button
              onClick={handlePayment}
              className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white px-8 py-3 text-lg font-medium"
            >
              Unlock for 200 EGP
            </Button>
          </div>
        )}

        {/* Form */}
        {isPaid && !isSubmitted && (
          <div className="wedding-card p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">Tell us about your wedding</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Photo Upload */}
              <div>
                <Label className="text-base font-medium text-gray-700 mb-3 block">
                  Couple Photo (Optional)
                </Label>
                <div className="border-2 border-dashed border-rose-200 rounded-lg p-6 text-center hover:border-rose-300 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="photo-upload"
                  />
                  <label htmlFor="photo-upload" className="cursor-pointer">
                    <Upload className="w-12 h-12 text-rose-400 mx-auto mb-3" />
                    <p className="text-gray-600">
                      {formData.couplePhoto ? formData.couplePhoto.name : 'Click to upload your photo'}
                    </p>
                  </label>
                </div>
              </div>

              {/* Wedding Date */}
              <div>
                <Label htmlFor="wedding-date" className="text-base font-medium text-gray-700 mb-3 block">
                  Wedding Date *
                </Label>
                <div className="relative">
                  <Input
                    id="wedding-date"
                    type="date"
                    value={formData.weddingDate}
                    onChange={(e) => setFormData({ ...formData, weddingDate: e.target.value })}
                    required
                    className="pl-10 border-rose-200 focus:border-rose-400 focus:ring-rose-400"
                  />
                  <Calendar className="w-5 h-5 text-rose-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                </div>
              </div>

              {/* Venue */}
              <div>
                <Label htmlFor="venue" className="text-base font-medium text-gray-700 mb-3 block">
                  Wedding Venue / Location *
                </Label>
                <div className="relative">
                  <Input
                    id="venue"
                    value={formData.venue}
                    onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                    placeholder="Enter your wedding venue or location"
                    required
                    className="pl-10 border-rose-200 focus:border-rose-400 focus:ring-rose-400"
                  />
                  <MapPin className="w-5 h-5 text-rose-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                </div>
              </div>

              {/* Personal Note */}
              <div>
                <Label htmlFor="personal-note" className="text-base font-medium text-gray-700 mb-3 block">
                  Personal Note (Optional)
                </Label>
                <Textarea
                  id="personal-note"
                  value={formData.personalNote}
                  onChange={(e) => setFormData({ ...formData, personalNote: e.target.value })}
                  placeholder="Share any special details, themes, or messages you'd like included..."
                  rows={4}
                  className="border-rose-200 focus:border-rose-400 focus:ring-rose-400"
                />
              </div>

              {/* Color Picker */}
              <div>
                <Label className="text-base font-medium text-gray-700 mb-3 block flex items-center gap-2">
                  <Palette className="w-5 h-5 text-rose-400" />
                  Choose Colors (Up to 5)
                </Label>
                <div className="grid grid-cols-5 gap-3">
                  {colorOptions.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => handleColorSelect(color)}
                      className={`w-12 h-12 rounded-lg border-2 transition-all ${
                        formData.selectedColors.includes(color)
                          ? 'border-gray-800 scale-110'
                          : 'border-gray-200 hover:border-gray-400'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Selected: {formData.selectedColors.length}/5 colors
                </p>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white py-3 text-lg font-medium"
              >
                Submit Request
              </Button>
            </form>
          </div>
        )}

        {/* Success Message */}
        {isSubmitted && (
          <div className="wedding-card p-8 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Request Received!</h3>
            <p className="text-gray-600 text-lg mb-2">
              Your request has been received! We'll get back to you with your custom invitation soon.
            </p>
            <p className="text-sm text-gray-500">
              Expected delivery: 3-5 business days
            </p>
          </div>
        )}

        {!isPaid && (
          <div className="wedding-card p-6 mt-6">
            <h4 className="text-lg font-semibold text-gray-800 mb-3">What's Included:</h4>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-400" />
                Custom design based on your preferences
              </li>
              <li className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-400" />
                Multiple format options (digital & print-ready)
              </li>
              <li className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-400" />
                Unlimited revisions until perfect
              </li>
              <li className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-400" />
                Professional design consultation
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Services;
