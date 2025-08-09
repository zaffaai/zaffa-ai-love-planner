import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [canResend, setCanResend] = useState(true);
  const [userType, setUserType] = useState<'user' | 'vendor'>('user');
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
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

          {/* Guest Mode Button (User only) */}
          {userType === 'user' && (
            <div className="mt-6">
              <Button
                onClick={handleGuestMode}
                variant="outline"
                className="w-full border-gray-300 hover:border-gray-400 hover:bg-gray-50 text-gray-700"
              >
                Continue as Guest
              </Button>
            </div>
          )}

          {/* Terms and Privacy */}
          <div className="text-center mt-6 text-xs text-muted-foreground">
            By continuing, you agree to our{' '}
            <button type="button" onClick={() => setShowTerms(true)} className="underline text-red-600 hover:text-red-700">
              Terms of Service
            </button>{' '}
            and{' '}
            <button type="button" onClick={() => setShowPrivacy(true)} className="underline text-red-600 hover:text-red-700">
              Privacy Policy
            </button>
            . We collect the data you provide and may share it with selected vendors to improve your experience.
          </div>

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

      {/* Terms of Service Modal */}
      <Dialog open={showTerms} onOpenChange={setShowTerms}>
        <DialogContent className="max-w-2xl bg-background">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Terms of Service</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground -mt-2">Effective Date: August 9, 2025</p>
          <ScrollArea className="max-h-[60vh] pr-2">
            <div className="space-y-4 text-foreground text-sm leading-relaxed">
              <p>[Terms of Service content goes here. Please provide the full text to insert.]</p>
            </div>
          </ScrollArea>
          <div className="flex justify-end pt-4">
            <Button variant="outline" onClick={() => setShowTerms(false)}>Close</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Privacy Policy Modal */}
      <Dialog open={showPrivacy} onOpenChange={setShowPrivacy}>
        <DialogContent className="max-w-2xl bg-background">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Privacy Policy</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground -mt-2">Effective Date: August 9, 2025</p>
          <ScrollArea className="max-h-[60vh] pr-2">
            <div className="space-y-4 text-foreground text-sm leading-relaxed">
              <p>[Privacy Policy content goes here. Please provide the full text to insert.]</p>
            </div>
          </ScrollArea>
          <div className="flex justify-end pt-4">
            <Button variant="outline" onClick={() => setShowPrivacy(false)}>Close</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Login;
