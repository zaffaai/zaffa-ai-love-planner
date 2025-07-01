import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ProfileCompletionModal from '@/components/ProfileCompletionModal';

const Signup = () => {
  const [userFormData, setUserFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  const [vendorFormData, setVendorFormData] = useState({
    name: '',
    businessName: '',
    category: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [showProfileCompletion, setShowProfileCompletion] = useState(false);
  const [userType, setUserType] = useState<'user' | 'vendor'>('user');
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleUserChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleVendorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVendorFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleCategoryChange = (value: string) => {
    setVendorFormData(prev => ({
      ...prev,
      category: value
    }));
  };

  const handleUserSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (userFormData.password !== userFormData.confirmPassword) {
      toast({
        title: "Error",
        description: "Passwords don't match",
        variant: "destructive"
      });
      return;
    }

    if (userFormData.password.length < 6) {
      toast({
        title: "Error",
        description: "Password must be at least 6 characters long",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    
    setTimeout(() => {
      toast({
        title: "Welcome to Zaffa AI! 🎉",
        description: "Your account has been created successfully",
      });
      setIsLoading(false);
      navigate('/profile'); // Redirect to profile completion on first signup
    }, 1000);
  };

  const handleVendorSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (vendorFormData.password !== vendorFormData.confirmPassword) {
      toast({
        title: "Error",
        description: "Passwords don't match",
        variant: "destructive"
      });
      return;
    }

    if (vendorFormData.password.length < 6) {
      toast({
        title: "Error",
        description: "Password must be at least 6 characters long",
        variant: "destructive"
      });
      return;
    }

    if (!vendorFormData.category) {
      toast({
        title: "Error",
        description: "Please select a business category",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    
    setTimeout(() => {
      toast({
        title: "Welcome to Zaffa AI! 🎉",
        description: "Your vendor account has been created successfully",
      });
      setIsLoading(false);
      navigate('/vendor-dashboard');
    }, 1000);
  };

  const handleProfileComplete = () => {
    navigate('/');
  };

  const handleProfileSkip = () => {
    navigate('/');
  };

  const vendorCategories = [
    'Makeup Artist',
    'Hair Stylist', 
    'Dress Designer',
    'Veil Designer',
    'Photographer',
    'Videographer',
    'Wedding Venue',
    'Catering',
    'Florist',
    'DJ/Music',
    'Wedding Planner',
    'Jewelry',
    'Transportation',
    'Decoration'
  ];

  return (
    <div className="min-h-screen wedding-gradient flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex flex-col items-center gap-4 mb-4">
            <img 
              src="/lovable-uploads/b612e1f4-7718-472a-8702-9ffa932b7195.png" 
              alt="Zaffa AI Logo"
              className="w-32 h-32 object-contain"
            />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Join Zaffa AI</h1>
          <p className="text-gray-600">Start planning your dream wedding today</p>
        </div>

        {/* Role-based Signup Forms */}
        <div className="wedding-card p-6">
          <Tabs value={userType} onValueChange={(value) => setUserType(value as 'user' | 'vendor')} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="user" className="text-sm">
                User
              </TabsTrigger>
              <TabsTrigger 
                value="vendor" 
                className="text-sm data-[state=active]:bg-red-700 data-[state=active]:text-white"
                style={{ backgroundColor: userType === 'vendor' ? '#b00020' : '', color: userType === 'vendor' ? 'white' : '' }}
              >
                Vendor
              </TabsTrigger>
            </TabsList>

            {/* User Registration Form */}
            <TabsContent value="user">
              <form onSubmit={handleUserSignup} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <Input
                    name="name"
                    type="text"
                    value={userFormData.name}
                    onChange={handleUserChange}
                    placeholder="Your full name"
                    required
                    className="border-pink-200 focus:border-red-400 focus:ring-red-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <Input
                    name="email"
                    type="email"
                    value={userFormData.email}
                    onChange={handleUserChange}
                    placeholder="your@email.com"
                    required
                    className="border-pink-200 focus:border-red-400 focus:ring-red-400"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <Input
                    name="password"
                    type="password"
                    value={userFormData.password}
                    onChange={handleUserChange}
                    placeholder="Create a password (min. 6 characters)"
                    required
                    minLength={6}
                    className="border-pink-200 focus:border-red-400 focus:ring-red-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password
                  </label>
                  <Input
                    name="confirmPassword"
                    type="password"
                    value={userFormData.confirmPassword}
                    onChange={handleUserChange}
                    placeholder="Confirm your password"
                    required
                    className="border-pink-200 focus:border-red-400 focus:ring-red-400"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-medium py-3"
                >
                  {isLoading ? 'Creating Account...' : 'Create Account'}
                </Button>
              </form>
            </TabsContent>

            {/* Vendor Registration Form */}
            <TabsContent value="vendor">
              <form onSubmit={handleVendorSignup} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <Input
                    name="name"
                    type="text"
                    value={vendorFormData.name}
                    onChange={handleVendorChange}
                    placeholder="Your full name"
                    required
                    className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Business Name
                  </label>
                  <Input
                    name="businessName"
                    type="text"
                    value={vendorFormData.businessName}
                    onChange={handleVendorChange}
                    placeholder="Your business name"
                    required
                    className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <Select value={vendorFormData.category} onValueChange={handleCategoryChange}>
                    <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                      <SelectValue placeholder="Select your business category" />
                    </SelectTrigger>
                    <SelectContent>
                      {vendorCategories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <Input
                    name="email"
                    type="email"
                    value={vendorFormData.email}
                    onChange={handleVendorChange}
                    placeholder="your@business.com"
                    required
                    className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <Input
                    name="password"
                    type="password"
                    value={vendorFormData.password}
                    onChange={handleVendorChange}
                    placeholder="Create a password (min. 6 characters)"
                    required
                    minLength={6}
                    className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password
                  </label>
                  <Input
                    name="confirmPassword"
                    type="password"
                    value={vendorFormData.confirmPassword}
                    onChange={handleVendorChange}
                    placeholder="Confirm your password"
                    required
                    className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium py-3"
                >
                  {isLoading ? 'Creating Vendor Account...' : 'Create Vendor Account'}
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          {/* Terms and Privacy */}
          <p className="text-center mt-6 text-xs text-gray-500">
            By creating an account, you agree to our{' '}
            <a href="/terms" className="text-red-600 hover:text-red-700 underline">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="/privacy" className="text-red-600 hover:text-red-700 underline">
              Privacy Policy
            </a>
            . We collect the data you provide and may share it with selected vendors to improve your experience.
          </p>

          <p className="text-center mt-4 text-sm text-gray-600">
            Already have an account?{' '}
            <button
              onClick={() => navigate('/login')}
              className={`font-medium ${userType === 'user' ? 'text-red-600 hover:text-red-700' : 'text-blue-600 hover:text-blue-700'}`}
            >
              Sign in
            </button>
          </p>
        </div>
      </div>

      {/* Profile Completion Modal - only for users */}
      <ProfileCompletionModal
        isOpen={showProfileCompletion}
        onClose={handleProfileSkip}
        onComplete={handleProfileComplete}
      />
    </div>
  );
};

export default Signup;
