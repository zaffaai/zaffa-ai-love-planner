import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';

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
  const [termsLoading, setTermsLoading] = useState(false);
  const [privacyLoading, setPrivacyLoading] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  
  useEffect(() => {
    if (showTerms) {
      setTermsLoading(true);
      const t = setTimeout(() => setTermsLoading(false), 300);
      return () => clearTimeout(t);
    }
  }, [showTerms]);

  useEffect(() => {
    if (showPrivacy) {
      setPrivacyLoading(true);
      const t = setTimeout(() => setPrivacyLoading(false), 300);
      return () => clearTimeout(t);
    }
  }, [showPrivacy]);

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
            {termsLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ) : (
              <div className="space-y-4 text-foreground text-sm leading-relaxed">
                <p><strong>Zaffa AI — Terms of Service</strong><br/>Effective Date: August 9, 2025</p>
                <p>Welcome to Zaffa AI — your wedding planning companion. These Terms of Service (“Terms”) are a legal agreement between you (“you,” “your”) and Zaffa AI (“we,” “our,” “us”). By using our platform, website, or app, you agree to follow these Terms.</p>
                <p><strong>1. Who Can Use Zaffa AI</strong><br/>- You must be at least 18 years old (or the legal age of majority in your country) to create an account.<br/>- You must provide accurate and complete information when signing up.<br/>- Vendors must ensure they have the rights and licenses to provide their services.</p>
                <p><strong>2. What We Offer</strong><br/>- For Users: Browse vendors, create wishlists, explore wedding ideas, and get planning suggestions from our AI assistant “Nour.”<br/>- For Vendors: Showcase your services, receive inquiries, and manage availability.<br/>- AI Assistant (“Nour”): Provides suggestions and tips based on the information you share — this is not professional, legal, medical, or financial advice.</p>
                <p><strong>3. Marketplace & Vendor Listings</strong><br/>- We do not own or operate the services listed by vendors.<br/>- We do not guarantee the quality, pricing, safety, legality, suitability, or availability of vendor services.<br/>- Any agreement you make with a vendor is strictly between you and the vendor.<br/>- We are not responsible for any issues, losses, or damages arising from vendor services or interactions.</p>
                <p><strong>4. Wishlists & Shared Links</strong><br/>- Wishlists are personal lists you can create and share.<br/>- When you share a wishlist link, anyone with the link may view it.<br/>- Contributors are responsible for their own contributions and payments (if applicable).</p>
                <p><strong>5. Payments & Premium Features</strong><br/>- Premium features may be offered on a paid basis.<br/>- All payments are processed by our payment partners. Additional terms may apply at checkout.<br/>- Refund terms (if any) will be shown at the time of purchase.</p>
                <p><strong>6. Your Responsibilities</strong><br/>You agree not to:<br/>- Post false, misleading, or unlawful information.<br/>- Harass, threaten, or spam any user or vendor.<br/>- Upload or share content you do not have permission to use, including copyrighted content.<br/>- Attempt to bypass security, scrape data, or overload the service.</p>
                <p><strong>7. Intellectual Property</strong><br/>- Zaffa AI (including branding, UI, text, designs, and AI prompts) is owned by us and protected by law.<br/>- Vendors retain ownership of their listings and grant us a non-exclusive, worldwide license to host, display, and promote their listings within Zaffa AI.</p>
                <p><strong>8. AI & Automation Disclaimer</strong><br/>- Output from “Nour” (or any AI feature) is generated content and may be incomplete, out-of-date, or inaccurate.<br/>- You should independently verify important details (e.g., prices, availability, locations, or timelines).<br/>- We disclaim liability for actions taken in reliance on AI output.</p>
                <p><strong>9. Service Changes & Availability</strong><br/>- We may modify, suspend, or discontinue parts of the service at any time.<br/>- We do not guarantee the service will be uninterrupted or error-free.</p>
                <p><strong>10. Termination</strong><br/>- We may suspend or terminate access if you violate these Terms or misuse the service.<br/>- You may stop using the service at any time. Some provisions survive termination (e.g., IP, disclaimers, limitations, dispute terms).</p>
                <p><strong>11. Limitation of Liability</strong><br/>- To the maximum extent permitted by law, we are not liable for indirect, incidental, special, consequential, or punitive damages; or for loss of profits, data, goodwill, or opportunities.<br/>- Our total liability for any claim is limited to the amount you paid us in the 12 months before the event giving rise to the claim, or USD $100, whichever is greater.</p>
                <p><strong>12. Governing Law</strong><br/>- These Terms are governed by the laws of the Arab Republic of Egypt, without regard to conflict-of-law principles. Venue for disputes will be Egyptian courts unless local mandatory law provides otherwise.</p>
                <p><strong>13. Changes to These Terms</strong><br/>- We may update these Terms from time to time. Material changes will be notified in-app or by email before they take effect. Continued use after changes means you accept the updated Terms.</p>
                <p>(End of Terms)</p>
              </div>
            )}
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
            {privacyLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ) : (
              <div className="space-y-4 text-foreground text-sm leading-relaxed">
                <p><strong>Zaffa AI — Privacy Policy</strong><br/>Effective Date: August 9, 2025</p>
                <p>Your privacy matters to us. This Policy explains how we collect, use, share, and protect information when you use Zaffa AI.</p>
                <p><strong>1. Information We Collect</strong><br/>- Account Info: name, email, password (hashed), region/city, wedding date, preferences.<br/>- Vendor Details (vendors only): business name, contact info, service categories, photos, availability/time slots.<br/>- Interactions: favorites, wishlists, shared links, contact requests sent to vendors, AI chat history with “Nour,” and activity related to planning tools.<br/>- Technical Data: device, browser type, IP address, language, timestamps, usage analytics, cookies/local storage identifiers.</p>
                <p><strong>2. How We Use Information</strong><br/>- Provide, maintain, and improve the platform and features.<br/>- Personalize recommendations and planning tips (including AI-generated insights).<br/>- Facilitate vendor discovery and enable contact requests you initiate.<br/>- Prevent fraud and misuse; ensure security and integrity.<br/>- Comply with legal obligations.</p>
                <p><strong>3. AI Processing</strong><br/>- To generate recommendations or planning tips, we may send relevant inputs (e.g., anonymized context such as city, season, and generic requirements) to trusted AI service providers for processing.<br/>- We minimize personal data in prompts and apply caching where possible to reduce repeated transfers.<br/>- AI outputs may be stored to improve user experience and for safety/abuse monitoring.</p>
                <p><strong>4. Sharing Your Information</strong><br/>- With Vendors: only when you initiate a contact request or booking-related action that reasonably requires sharing (e.g., your name and preferred date).<br/>- With Service Providers: hosting, analytics, communications, payments, and AI processing under contractual confidentiality and data protection obligations.<br/>- Legal & Safety: if required by law, regulation, or to protect rights, property, or safety of users, vendors, or the platform.<br/>- We do not sell personal information.</p>
                <p><strong>5. Cookies & Similar Technologies</strong><br/>- We use cookies/local storage to keep you signed in, remember preferences, measure performance, and secure the service. You can manage cookies via your browser settings, but core features may not work without them.</p>
                <p><strong>6. Data Retention</strong><br/>- We retain data while your account is active and as needed to provide the service and comply with legal obligations. You may request account deletion; some records may be retained where legally required or for security/audit purposes.</p>
                <p><strong>7. Your Choices & Rights</strong><br/>- Access/Correction/Deletion: you can access and edit profile data or request deletion. We may need to verify your identity before fulfilling requests.<br/>- Marketing: you can opt out of non-essential notifications.<br/>- Local Rights: depending on your location, you may have additional rights. We will honor applicable legal requirements.</p>
                <p><strong>8. Security</strong><br/>- We use reasonable technical and organizational safeguards; however, no method is 100% secure.</p>
                <p><strong>9. Children’s Privacy</strong><br/>- The service is not directed to children under 13, and we do not knowingly collect data from them.</p>
                <p><strong>10. Changes to This Policy</strong><br/>- We may update this Policy periodically. Material changes will be notified in-app or by email before taking effect. Continued use after changes means you accept the updated Policy.</p>
                <p>(End of Privacy Policy)</p>
              </div>
            )}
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
