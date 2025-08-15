import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Heart, Calendar, MapPin, Users } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';

const RSVPForm = () => {
  const { weddingId } = useParams<{ weddingId: string }>();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    attendance: '',
    plusOne: false,
    plusOneName: '',
    dietaryRestrictions: '',
    specialRequests: '',
    songRequest: ''
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.attendance) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    // Submit RSVP
    toast({
      title: "RSVP Submitted",
      description: "Thank you for your response! We can't wait to celebrate with you.",
    });

    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      attendance: '',
      plusOne: false,
      plusOneName: '',
      dietaryRestrictions: '',
      specialRequests: '',
      songRequest: ''
    });
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-2xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Heart className="w-12 h-12 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Sarah & Ahmed</h1>
          <p className="text-xl text-muted-foreground">You're Invited to Our Wedding!</p>
        </div>

        {/* Wedding Details */}
        <Card className="wedding-card mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="flex flex-col items-center">
                <Calendar className="w-8 h-8 text-primary mb-2" />
                <h3 className="font-semibold">Date</h3>
                <p className="text-muted-foreground">June 15, 2024</p>
              </div>
              <div className="flex flex-col items-center">
                <MapPin className="w-8 h-8 text-primary mb-2" />
                <h3 className="font-semibold">Venue</h3>
                <p className="text-muted-foreground">The Garden Pavilion</p>
                <p className="text-sm text-muted-foreground">Alexandria, Egypt</p>
              </div>
              <div className="flex flex-col items-center">
                <Users className="w-8 h-8 text-primary mb-2" />
                <h3 className="font-semibold">Celebration</h3>
                <p className="text-muted-foreground">6:00 PM</p>
                <p className="text-sm text-muted-foreground">Dinner & Dancing</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* RSVP Form */}
        <Card className="wedding-card">
          <CardHeader>
            <CardTitle>Please Respond by May 1st, 2024</CardTitle>
            <CardDescription>
              We're excited to celebrate with you! Please let us know if you'll be joining us.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="+20 123 456 7890"
                />
              </div>

              {/* Attendance */}
              <div className="space-y-3">
                <Label>Will you be attending? *</Label>
                <RadioGroup 
                  value={formData.attendance} 
                  onValueChange={(value) => handleInputChange('attendance', value)}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="yes" />
                    <Label htmlFor="yes" className="cursor-pointer">
                      Yes, I'll be there! Can't wait to celebrate with you.
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="no" />
                    <Label htmlFor="no" className="cursor-pointer">
                      Sorry, I can't make it. I'll be thinking of you!
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Plus One Section - Only show if attending */}
              {formData.attendance === 'yes' && (
                <>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="plusOne"
                        checked={formData.plusOne}
                        onCheckedChange={(checked) => handleInputChange('plusOne', checked === true)}
                      />
                      <Label htmlFor="plusOne" className="cursor-pointer">
                        I'll be bringing a plus one
                      </Label>
                    </div>

                    {formData.plusOne && (
                      <div className="space-y-2 ml-6">
                        <Label htmlFor="plusOneName">Plus One Name</Label>
                        <Input
                          id="plusOneName"
                          value={formData.plusOneName}
                          onChange={(e) => handleInputChange('plusOneName', e.target.value)}
                          placeholder="Your guest's full name"
                        />
                      </div>
                    )}
                  </div>

                  {/* Dietary Restrictions */}
                  <div className="space-y-2">
                    <Label htmlFor="dietary">Dietary Restrictions or Allergies</Label>
                    <Textarea
                      id="dietary"
                      value={formData.dietaryRestrictions}
                      onChange={(e) => handleInputChange('dietaryRestrictions', e.target.value)}
                      placeholder="Please let us know about any dietary restrictions, food allergies, or special meal requirements..."
                      rows={3}
                    />
                  </div>

                  {/* Song Request */}
                  <div className="space-y-2">
                    <Label htmlFor="songRequest">Song Request</Label>
                    <Input
                      id="songRequest"
                      value={formData.songRequest}
                      onChange={(e) => handleInputChange('songRequest', e.target.value)}
                      placeholder="Any song you'd love to hear at our wedding?"
                    />
                  </div>
                </>
              )}

              {/* Special Requests */}
              <div className="space-y-2">
                <Label htmlFor="specialRequests">Special Requests or Messages</Label>
                <Textarea
                  id="specialRequests"
                  value={formData.specialRequests}
                  onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                  placeholder="Any special requests, accessibility needs, or a sweet message for the happy couple..."
                  rows={3}
                />
              </div>

              {/* Submit Button */}
              <Button type="submit" className="w-full" size="lg">
                Submit RSVP
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Footer Message */}
        <div className="text-center mt-8 text-muted-foreground">
          <p>Looking forward to celebrating with you!</p>
          <p className="text-sm mt-2">
            Questions? Contact us at{' '}
            <a href="mailto:sarah.ahmed.wedding@email.com" className="text-primary hover:underline">
              sarah.ahmed.wedding@email.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RSVPForm;