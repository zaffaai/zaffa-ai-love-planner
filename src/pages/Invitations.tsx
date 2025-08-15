import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Upload, Heart, Flower, TreePine, Crown, Clock } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const invitationStyles = [
  {
    id: 'floral',
    name: 'Floral',
    icon: Flower,
    description: 'Elegant floral designs with botanical elements',
    color: 'from-green-50 to-pink-50',
    preview: '/lovable-uploads/1154e9d8-a4c1-4793-82df-8ec23c6b5cab.png'
  },
  {
    id: 'rustic',
    name: 'Rustic',
    icon: TreePine,
    description: 'Natural, countryside charm with earthy tones',
    color: 'from-amber-50 to-orange-50',
    preview: '/lovable-uploads/1154e9d8-a4c1-4793-82df-8ec23c6b5cab.png'
  },
  {
    id: 'classic',
    name: 'Classic',
    icon: Crown,
    description: 'Timeless elegance with traditional elements',
    color: 'from-slate-50 to-stone-50',
    preview: '/lovable-uploads/1154e9d8-a4c1-4793-82df-8ec23c6b5cab.png'
  },
  {
    id: 'vintage',
    name: 'Vintage',
    icon: Clock,
    description: 'Romantic vintage-inspired designs',
    color: 'from-rose-50 to-pink-50',
    preview: '/lovable-uploads/1154e9d8-a4c1-4793-82df-8ec23c6b5cab.png'
  }
];

const Invitations = () => {
  const [selectedStyle, setSelectedStyle] = useState<string>('');
  const [formData, setFormData] = useState({
    coupleNames: '',
    eventDate: '',
    venue: '',
    colorPreferences: '',
    additionalDetails: ''
  });
  const [uploadedPhoto, setUploadedPhoto] = useState<File | null>(null);
  const { toast } = useToast();

  const handleStyleSelect = (styleId: string) => {
    setSelectedStyle(styleId);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedPhoto(file);
      toast({
        title: "Photo uploaded",
        description: "Your couple photo has been uploaded successfully",
      });
    }
  };

  const handleSubmitRequest = () => {
    if (!selectedStyle || !formData.coupleNames || !formData.eventDate) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Request submitted",
      description: "Your invitation design request has been submitted. We'll contact you within 24 hours!",
    });

    // Reset form
    setSelectedStyle('');
    setFormData({
      coupleNames: '',
      eventDate: '',
      venue: '',
      colorPreferences: '',
      additionalDetails: ''
    });
    setUploadedPhoto(null);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-foreground">Wedding Invitations</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Create stunning custom wedding invitations that perfectly capture your love story
        </p>
      </div>

      {/* Style Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-primary" />
            Choose Your Style
          </CardTitle>
          <CardDescription>
            Select an invitation style that matches your wedding theme
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {invitationStyles.map((style) => {
              const Icon = style.icon;
              return (
                <Card 
                  key={style.id}
                  className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                    selectedStyle === style.id 
                      ? 'ring-2 ring-primary border-primary' 
                      : 'hover:border-primary/50'
                  }`}
                  onClick={() => handleStyleSelect(style.id)}
                >
                  <CardContent className="p-4">
                    <div className={`rounded-lg p-4 mb-3 bg-gradient-to-br ${style.color}`}>
                      <Icon className="w-8 h-8 mx-auto text-primary" />
                    </div>
                    <h3 className="font-semibold text-center mb-2">{style.name}</h3>
                    <p className="text-sm text-muted-foreground text-center">
                      {style.description}
                    </p>
                    {selectedStyle === style.id && (
                      <Badge className="w-full justify-center mt-2">
                        Selected
                      </Badge>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Design Request Form */}
      <Card>
        <CardHeader>
          <CardTitle>Design Request Details</CardTitle>
          <CardDescription>
            Tell us about your special day so we can create the perfect invitation
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="coupleNames">Couple Names *</Label>
              <Input
                id="coupleNames"
                placeholder="e.g., Sarah & Michael"
                value={formData.coupleNames}
                onChange={(e) => handleInputChange('coupleNames', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="eventDate">Wedding Date *</Label>
              <Input
                id="eventDate"
                type="date"
                value={formData.eventDate}
                onChange={(e) => handleInputChange('eventDate', e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="venue">Venue</Label>
            <Input
              id="venue"
              placeholder="e.g., The Garden Pavilion, Alexandria"
              value={formData.venue}
              onChange={(e) => handleInputChange('venue', e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="colorPreferences">Color Preferences</Label>
            <Select onValueChange={(value) => handleInputChange('colorPreferences', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select your preferred colors" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="blush-gold">Blush & Gold</SelectItem>
                <SelectItem value="navy-rose">Navy & Rose Gold</SelectItem>
                <SelectItem value="sage-cream">Sage & Cream</SelectItem>
                <SelectItem value="burgundy-gold">Burgundy & Gold</SelectItem>
                <SelectItem value="dusty-blue">Dusty Blue & White</SelectItem>
                <SelectItem value="custom">Custom Colors</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="couplePhoto">Couple Photo (Optional)</Label>
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
              <input
                type="file"
                id="couplePhoto"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
              <label htmlFor="couplePhoto" className="cursor-pointer">
                <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  {uploadedPhoto ? uploadedPhoto.name : 'Click to upload a couple photo'}
                </p>
              </label>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="additionalDetails">Additional Details</Label>
            <Textarea
              id="additionalDetails"
              placeholder="Any special requests, cultural elements, or design preferences..."
              value={formData.additionalDetails}
              onChange={(e) => handleInputChange('additionalDetails', e.target.value)}
              rows={4}
            />
          </div>

          <Button 
            onClick={handleSubmitRequest}
            className="w-full"
            size="lg"
          >
            Submit Design Request
          </Button>
        </CardContent>
      </Card>

      {/* Sample Designs */}
      <Card>
        <CardHeader>
          <CardTitle>Inspiration Gallery</CardTitle>
          <CardDescription>
            Browse our previous designs for inspiration
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map((index) => (
              <div key={index} className="wedding-card p-4">
                <img 
                  src="/lovable-uploads/1154e9d8-a4c1-4793-82df-8ec23c6b5cab.png"
                  alt={`Sample invitation ${index}`}
                  className="w-full h-48 object-cover rounded-lg mb-3"
                />
                <p className="text-sm text-muted-foreground text-center">
                  Sample Design {index}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Invitations;