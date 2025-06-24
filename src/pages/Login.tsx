
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login with role-based redirect
    setTimeout(() => {
      toast({
        title: "Welcome back!",
        description: `Successfully signed in as ${userType === 'user' ? 'User' : 'Vendor'}`,
      });
      
      // Role-based navigation
      if (userType === 'vendor') {
        navigate('/vendor-dashboard'); // This would be a vendor dashboard route
      } else {
        navigate('/explore'); // Users go to vendor discovery
      }
      setIsLoading(false);
    }, 1000);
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

  const handleGoogleLogin = () => {
    toast({
      title: "Coming Soon",
      description: "Google login will be available soon!",
    });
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
                👰 User
              </TabsTrigger>
              <TabsTrigger value="vendor" className="text-sm">
                🧑‍🎨 Vendor
              </TabsTrigger>
            </TabsList>

            <TabsContent value="user" className="space-y-4">
              <div className={userType === 'user' ? 'block' : 'hidden'}>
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
              </div>
            </TabsContent>

            <TabsContent value="vendor" className="space-y-4">
              <div className={userType === 'vendor' ? 'block' : 'hidden'}>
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
              </div>
            </TabsContent>
          </Tabs>

          {/* Google Login - shown for both types */}
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className={`w-full border-t ${userType === 'user' ? 'border-pink-200' : 'border-gray-300'}`}></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>

            <Button
              onClick={handleGoogleLogin}
              variant="outline"
              className={`w-full mt-4 ${userType === 'user' ? 'border-pink-200 hover:border-red-300 hover:bg-red-50' : 'border-gray-300 hover:border-blue-300 hover:bg-blue-50'}`}
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </Button>
          </div>

          <p className="text-center mt-6 text-sm text-gray-600">
            Don't have an account?{' '}
            <button
              onClick={() => navigate('/signup')}
              className={`font-medium ${userType === 'user' ? 'text-red-600 hover:text-red-700' : 'text-blue-600 hover:text-blue-700'}`}
            >
              Sign up
            </button>
          </p>

          <div className="text-center mt-4">
            <button 
              className="text-sm text-gray-500 hover:text-gray-700"
              onClick={() => setUserType(userType === 'user' ? 'vendor' : 'user')}
            >
              {userType === 'user' ? 'Are you a Vendor? Tap here' : 'Are you a User? Tap here'}
            </button>
          </div>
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
