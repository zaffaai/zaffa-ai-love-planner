import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [canResend, setCanResend] = useState(true);
  const [userType, setUserType] = useState<'user' | 'vendor'>('user');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const returnTo = searchParams.get('returnTo');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login with role-based redirect
    setTimeout(() => {
      toast({
        title: "Welcome back!",
        description: `Successfully signed in as ${userType === 'user' ? 'User' : 'Vendor'}`,
      });
      
      // Role-based navigation with returnTo preservation
      if (returnTo) {
        navigate(returnTo);
      } else if (userType === 'vendor') {
        navigate('/vendor-dashboard');
      } else {
        navigate('/onboarding'); // Redirect to onboarding for profile completion
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleGuestMode = () => {
    toast({
      title: "Welcome Guest!",
      description: "You can browse vendors without an account",
    });
    navigate('/explore');
  };

  const handleForgotPassword = () => {
    if (!forgotEmail) {
      toast({
        title: "Email Required",
        description: "Please enter your email address",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Reset link sent!",
      description: `Password reset instructions have been sent to ${forgotEmail}`,
    });

    setCanResend(false);
    setTimeout(() => setCanResend(true), 60000);
    setShowForgotPassword(false);
    setForgotEmail('');
  };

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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-gray-600">Sign in to continue planning your perfect wedding</p>
        </div>

        {/* Role Switcher */}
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

            <TabsContent value="user" className="space-y-4">
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="border-pink-200 focus:border-red-400 focus:ring-red-400"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setShowForgotPassword(true)}
                    className="text-sm text-red-600 hover:text-red-700 font-medium"
                  >
                    Forgot Password?
                  </button>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-medium py-3"
                >
                  {isLoading ? 'Signing in...' : 'Sign In'}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="vendor" className="space-y-4">
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setShowForgotPassword(true)}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Forgot Password?
                  </button>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium py-3"
                >
                  {isLoading ? 'Signing in...' : 'Sign In as Vendor'}
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          {/* Guest Mode Button */}
          <div className="mt-6">
            <Button
              onClick={handleGuestMode}
              variant="outline"
              className="w-full border-gray-300 hover:border-gray-400 hover:bg-gray-50 text-gray-700"
            >
              Continue as Guest
            </Button>
          </div>

          {/* Terms and Privacy */}
          <p className="text-center mt-6 text-xs text-gray-500">
            By continuing, you agree to our{' '}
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
            Don't have an account?{' '}
            <button
              onClick={() => navigate(returnTo ? `/signup?returnTo=${encodeURIComponent(returnTo)}` : '/signup')}
              className={`font-medium ${userType === 'user' ? 'text-red-600 hover:text-red-700' : 'text-blue-600 hover:text-blue-700'}`}
            >
              Sign up
            </button>
          </p>
        </div>
      </div>

      {/* Forgot Password Modal */}
      <Dialog open={showForgotPassword} onOpenChange={setShowForgotPassword}>
        <DialogContent className="max-w-md bg-white">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-gray-900 text-center mb-4">
              Reset Your Password
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <p className="text-gray-600 text-center">
              Enter your email address and we'll send you a link to reset your password.
            </p>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <Input
                type="email"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                placeholder="your@email.com"
                className={userType === 'user' ? 'border-pink-200 focus:border-red-400 focus:ring-red-400' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'}
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setShowForgotPassword(false)}
                className={`flex-1 ${userType === 'user' ? 'border-pink-200 hover:border-red-300 hover:bg-red-50' : 'border-gray-300 hover:border-blue-300 hover:bg-blue-50'}`}
              >
                Cancel
              </Button>
              <Button
                onClick={handleForgotPassword}
                disabled={!canResend}
                className={`flex-1 ${userType === 'user' ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800' : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800'} text-white`}
              >
                {canResend ? 'Send Reset Link' : 'Please wait...'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Login;
