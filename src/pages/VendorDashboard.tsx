
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { 
  Star, 
  Calendar, 
  Image, 
  Users, 
  MessageSquare, 
  Camera, 
  Clock, 
  Lock,
  Trophy,
  Shield,
  Share2,
  QrCode,
  Copy,
  CheckCircle,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';
import Header from '@/components/Header';
import { useToast } from '@/hooks/use-toast';

const VendorDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [supportMessage, setSupportMessage] = useState('');
  const { toast } = useToast();

  // Mock data
  const vendorData = {
    name: 'Sarah\'s Bridal Boutique',
    category: 'Dress Designer',
    city: 'Cairo',
    profileCompletion: 60,
    profileLink: 'https://zaffa.ai/sarah-bridal-boutique',
    isVerified: false,
    availabilityActive: false,
    isFeatured: false,
    completionTasks: [
      { task: 'Add 3 photos', completed: false },
      { task: 'Set your city', completed: true },
      { task: 'Describe your service', completed: false },
      { task: 'Add contact details', completed: true },
    ]
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(vendorData.profileLink);
    toast({
      title: "Link copied!",
      description: "Your profile link has been copied to clipboard",
    });
  };

  const handleActivateAvailability = (duration: string) => {
    toast({
      title: "Availability Activated!",
      description: `Your availability is now visible for ${duration}`,
    });
  };

  const handleGetFeatured = (duration: string) => {
    toast({
      title: "Feature Request Sent!",
      description: `Your request to be featured for ${duration} has been submitted`,
    });
  };

  const handleVerificationRequest = () => {
    toast({
      title: "Verification Requested!",
      description: "Your verification request has been submitted for review",
    });
  };

  const handleSupportSubmit = () => {
    if (!supportMessage.trim()) return;
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours",
    });
    setSupportMessage('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Vendor Dashboard" />
      
      <div className="max-w-md mx-auto">
        {/* Welcome Header */}
        <div className="bg-white px-4 py-6 text-center border-b">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            Welcome back, Sarah
          </h1>
          <p className="text-gray-600 text-sm">
            {vendorData.category} | {vendorData.city}
          </p>
        </div>

        {/* Tab Navigation */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full h-12 bg-white border-b grid grid-cols-4 rounded-none">
            <TabsTrigger value="dashboard" className="text-xs">Dashboard</TabsTrigger>
            <TabsTrigger value="availability" className="text-xs">Availability</TabsTrigger>
            <TabsTrigger value="mypage" className="text-xs">My Page</TabsTrigger>
            <TabsTrigger value="support" className="text-xs">Support</TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="px-4 py-6 space-y-6">
            {/* Profile Completion */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle size={20} className="text-blue-600" />
                  Profile Completion
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Your profile is {vendorData.profileCompletion}% complete</span>
                  <Badge variant="outline">{vendorData.profileCompletion}%</Badge>
                </div>
                <Progress value={vendorData.profileCompletion} className="h-3" />
                <div className="space-y-2">
                  {vendorData.completionTasks.map((item, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      <div className={`w-4 h-4 rounded-full ${item.completed ? 'bg-green-500' : 'bg-gray-200'} flex items-center justify-center`}>
                        {item.completed && <CheckCircle size={12} className="text-white" />}
                      </div>
                      <span className={item.completed ? 'text-gray-500 line-through' : 'text-gray-700'}>
                        {item.task}
                      </span>
                    </div>
                  ))}
                </div>
                <Button className="w-full">Complete Profile</Button>
              </CardContent>
            </Card>

            {/* Get Featured */}
            <Card className="border-yellow-200 bg-yellow-50">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Trophy size={20} className="text-yellow-600" />
                  Get Featured
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-gray-600">
                  Stand out and get more clients by featuring your business
                </p>
                <div className="bg-white rounded-lg p-3 border border-yellow-200">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <Star className="text-yellow-600" size={20} />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Featured Vendor</p>
                      <p className="text-xs text-gray-500">Appears at top of search results</p>
                    </div>
                    <Badge className="bg-yellow-500 text-white">FEATURED</Badge>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleGetFeatured('1 Day')}>
                    1 Day
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleGetFeatured('1 Week')}>
                    1 Week
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleGetFeatured('1 Month')}>
                    1 Month
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Verified Badge */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield size={20} className="text-blue-600" />
                  Get Verified
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-gray-600">
                  Build trust with clients by getting your business verified
                </p>
                <div className="flex items-center gap-2">
                  <Shield size={16} className="text-blue-600" />
                  <span className="text-sm font-medium text-gray-900">Verified Business</span>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">VERIFIED</Badge>
                </div>
                <Button 
                  className="w-full" 
                  variant="outline"
                  onClick={handleVerificationRequest}
                  disabled={vendorData.isVerified}
                >
                  {vendorData.isVerified ? 'Verified ✓' : 'Request Verification'}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Availability Tab */}
          <TabsContent value="availability" className="px-4 py-6 space-y-6">
            <Card className="border-blue-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Calendar size={20} />
                  Availability Calendar
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {!vendorData.availabilityActive ? (
                  <>
                    <div className="relative">
                      <div className="grid grid-cols-7 gap-1 opacity-30">
                        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                          <div key={i} className="text-center text-xs p-2 bg-gray-100">{day}</div>
                        ))}
                        {Array.from({length: 35}).map((_, i) => (
                          <div key={i} className="aspect-square bg-gray-50 border text-xs flex items-center justify-center">
                            {i < 31 ? i + 1 : ''}
                          </div>
                        ))}
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center bg-white/80">
                        <div className="text-center">
                          <Lock size={24} className="mx-auto text-gray-400 mb-2" />
                          <p className="text-sm font-medium text-gray-900">Availability is currently hidden</p>
                          <p className="text-xs text-gray-500">Upgrade to show your time slots</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Button 
                        className="w-full bg-blue-600 hover:bg-blue-700"
                        onClick={() => handleActivateAvailability('1 Week')}
                      >
                        Activate for 1 Week
                      </Button>
                      <Button 
                        className="w-full bg-blue-600 hover:bg-blue-700"
                        onClick={() => handleActivateAvailability('1 Month')}
                      >
                        Activate for 1 Month
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <CheckCircle size={32} className="mx-auto text-green-500 mb-2" />
                    <p className="font-medium text-gray-900">Availability Active</p>
                    <p className="text-sm text-gray-500">Your calendar is visible to clients</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* My Page Tab */}
          <TabsContent value="mypage" className="px-4 py-6 space-y-6">
            {/* Custom Link Sharing */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Share2 size={20} />
                  Share Your Page
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Your Public Profile Link</label>
                  <div className="flex gap-2">
                    <Input 
                      value={vendorData.profileLink} 
                      readOnly 
                      className="text-sm"
                    />
                    <Button variant="outline" size="sm" onClick={handleCopyLink}>
                      <Copy size={16} />
                    </Button>
                  </div>
                </div>
                <div className="text-center py-4 border-t">
                  <QrCode size={48} className="mx-auto text-gray-400 mb-2" />
                  <p className="text-sm text-gray-600">QR Code</p>
                  <Button variant="outline" size="sm" className="mt-2">
                    Generate QR Code
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Profile Preview */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Profile Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                      <Camera size={20} className="text-gray-400" />
                    </div>
                    <div>
                      <h3 className="font-medium">{vendorData.name}</h3>
                      <p className="text-sm text-gray-500">{vendorData.category}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <MapPin size={12} className="text-gray-400" />
                        <span className="text-xs text-gray-500">{vendorData.city}</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full text-sm">
                    View Full Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Support Tab */}
          <TabsContent value="support" className="px-4 py-6 space-y-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <MessageSquare size={20} />
                  Contact Zaffa AI Team
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-gray-600">
                  Need help? Contact our team and we'll get back to you within 24 hours.
                </p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      How can we help you?
                    </label>
                    <Textarea
                      value={supportMessage}
                      onChange={(e) => setSupportMessage(e.target.value)}
                      placeholder="Describe your issue or question..."
                      className="min-h-[100px]"
                    />
                  </div>
                  <Button 
                    className="w-full"
                    onClick={handleSupportSubmit}
                    disabled={!supportMessage.trim()}
                  >
                    Send Message
                  </Button>
                </div>
                
                <div className="pt-4 border-t space-y-3">
                  <p className="text-sm font-medium text-gray-700">Other ways to reach us:</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Mail size={16} className="text-gray-400" />
                      <span className="text-sm text-gray-600">support@zaffa.ai</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone size={16} className="text-gray-400" />
                      <span className="text-sm text-gray-600">+20 100 123 4567</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default VendorDashboard;
