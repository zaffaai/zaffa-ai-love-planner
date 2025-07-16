import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { CalendarIcon, ChevronDown, Heart, Sparkles, Upload, X, Info } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

const formSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  phoneNumber: z.string().min(10, 'Please enter a valid phone number'),
  city: z.string().min(1, 'Please select your city'),
  weddingDate: z.date({
    required_error: 'Wedding date is required',
  }),
  partnerName: z.string().optional(),
  profilePicture: z.string().optional(),
  allowVendorContact: z.boolean().default(false),
  weddingVenue: z.string().optional(),
  weddingThemes: z.array(z.string()).optional(),
  preferredContact: z.enum(['whatsapp', 'email', 'phone']).optional(),
  guestCount: z.string().optional(),
  budgetRange: z.string().optional(),
  dietaryNotes: z.string().optional(),
  zapierWebhook: z.string().url().optional().or(z.literal('')),
});

type FormData = z.infer<typeof formSchema>;

const Onboarding = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      phoneNumber: '',
      city: '',
      partnerName: '',
      profilePicture: '',
      allowVendorContact: false,
      weddingVenue: '',
      weddingThemes: [],
      preferredContact: 'whatsapp',
      guestCount: '',
      budgetRange: '',
      dietaryNotes: '',
      zapierWebhook: '',
    },
  });

  const egyptianCities = [
    'Cairo', 'Alexandria', 'Giza', 'Luxor', 'Aswan', 'Hurghada', 'Sharm El Sheikh',
    'Mansoura', 'Tanta', 'Zagazig', 'Ismailia', 'Port Said', 'Suez', 'Fayoum',
    'Minya', 'Asyut', 'Sohag', 'Qena', 'Other'
  ];

  const weddingThemes = [
    'Classic', 'Modern', 'Boho', 'Fairytale', 'Outdoor', 'Traditional', 'Vintage', 'Rustic', 'Other'
  ];

  const guestCounts = [
    '1-50', '51-100', '101-200', '201-300', '301-500', '500+'
  ];

  const budgetRanges = [
    'Under 50,000 EGP', '50,000 - 100,000 EGP', '100,000 - 200,000 EGP', 
    '200,000 - 500,000 EGP', '500,000+ EGP', 'Prefer not to say'
  ];

  const defaultAvatars = [
    '👰', '🤵', '💐', '💍', '👗', '🤴', '👸', '🌹', '💕', '🎉'
  ];

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setProfileImage(result);
        form.setValue('profilePicture', result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setProfileImage(null);
    const randomAvatar = defaultAvatars[Math.floor(Math.random() * defaultAvatars.length)];
    form.setValue('profilePicture', randomAvatar);
  };

  const sendToGoogleSheets = async (data: FormData) => {
    const webhookUrl = data.zapierWebhook;
    if (!webhookUrl) return;

    try {
      const payload = {
        fullName: data.fullName,
        phoneNumber: data.phoneNumber,
        city: data.city,
        weddingDate: data.weddingDate.toISOString(),
        partnerName: data.partnerName || '',
        allowVendorContact: data.allowVendorContact,
        weddingVenue: data.weddingVenue || '',
        weddingThemes: data.weddingThemes?.join(', ') || '',
        preferredContact: data.preferredContact || '',
        guestCount: data.guestCount || '',
        budgetRange: data.budgetRange || '',
        dietaryNotes: data.dietaryNotes || '',
        submittedAt: new Date().toISOString(),
      };

      await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        mode: 'no-cors',
        body: JSON.stringify(payload),
      });

      toast({
        title: "Data sent to Google Sheets!",
        description: "Your information has been saved to the spreadsheet.",
      });
    } catch (error) {
      console.error('Error sending to Google Sheets:', error);
      toast({
        title: "Warning",
        description: "Profile saved locally, but couldn't send to Google Sheets.",
        variant: "default",
      });
    }
  };

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    
    // Send to Google Sheets if webhook URL is provided
    if (data.zapierWebhook) {
      await sendToGoogleSheets(data);
    }
    
    setTimeout(() => {
      console.log('Profile data:', data);
      
      // Store profile data in localStorage for demo purposes
      localStorage.setItem('userProfile', JSON.stringify({
        ...data,
        profilePicture: profileImage || defaultAvatars[0]
      }));
      
      toast({
        title: "Profile Completed! 🎉",
        description: "Welcome to your wedding planning journey!",
      });
      
      setIsLoading(false);
      navigate('/');
    }, 1000);
  };

  const handleSkip = () => {
    navigate('/');
  };

  const handleThemeChange = (theme: string, checked: boolean) => {
    const currentThemes = form.getValues('weddingThemes') || [];
    if (checked) {
      form.setValue('weddingThemes', [...currentThemes, theme]);
    } else {
      form.setValue('weddingThemes', currentThemes.filter(t => t !== theme));
    }
  };

  return (
    <div className="min-h-screen wedding-gradient flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center items-center gap-2 mb-4">
            <img 
              src="/lovable-uploads/b612e1f4-7718-472a-8702-9ffa932b7195.png" 
              alt="Zaffa AI Logo" 
              className="w-16 h-16 object-contain"
            />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Let's Complete Your Profile!</h1>
          <p className="text-gray-600 text-lg">Help us personalize your wedding planning experience</p>
        </div>

        {/* Form */}
        <div className="wedding-card p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Google Sheets Integration */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <h3 className="text-sm font-medium text-blue-900 mb-2">Google Sheets Integration (Optional)</h3>
                <FormField
                  control={form.control}
                  name="zapierWebhook"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-blue-700 text-sm">Zapier Webhook URL</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="https://hooks.zapier.com/hooks/catch/..."
                          {...field}
                          className="border-blue-200 focus:border-blue-400 focus:ring-blue-400 text-sm"
                        />
                      </FormControl>
                      <p className="text-xs text-blue-600 mt-1">
                        Add your Zapier webhook URL to automatically save form data to Google Sheets
                      </p>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Profile Picture Section */}
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <Avatar className="w-24 h-24">
                    <AvatarImage src={profileImage || undefined} />
                    <AvatarFallback className="bg-rose-100 text-rose-600 text-2xl">
                      {form.watch('profilePicture') || '👤'}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="absolute -bottom-2 -right-2 flex gap-1">
                    <label htmlFor="profile-upload" className="cursor-pointer">
                      <div className="bg-rose-500 text-white p-2 rounded-full hover:bg-rose-600 transition-colors">
                        <Upload className="w-4 h-4" />
                      </div>
                      <input
                        id="profile-upload"
                        type="file"
                        accept="image/jpeg,image/png"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                    
                    {profileImage && (
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        className="bg-gray-500 text-white p-2 rounded-full hover:bg-gray-600 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Required Fields */}
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700 font-medium">Full Name *</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Your full name"
                            {...field}
                            className="border-pink-200 focus:border-red-400 focus:ring-red-400"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phoneNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700 font-medium">Phone Number *</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="+20 100 123 4567"
                            {...field}
                            className="border-pink-200 focus:border-red-400 focus:ring-red-400"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Vendor Contact Permission */}
                <FormField
                  control={form.control}
                  name="allowVendorContact"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border border-pink-200 p-4 bg-rose-50">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          className="border-pink-300 data-[state=checked]:bg-red-600 data-[state=checked]:border-red-600"
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel className="text-sm font-medium flex items-center gap-2">
                          Allow vendors to view my contact details and get in touch with me
                          <div className="relative group">
                            <Info className="w-4 h-4 text-gray-400 cursor-help" />
                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-800 text-white text-xs rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-10">
                              This helps vendors reach out with personalized support and offers
                            </div>
                          </div>
                        </FormLabel>
                        <p className="text-xs text-gray-600">
                          This helps vendors reach out with personalized support and offers.
                        </p>
                      </div>
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="city"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700 font-medium">City *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="border-pink-200 focus:border-red-400 focus:ring-red-400">
                              <SelectValue placeholder="Select your city" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {egyptianCities.map((city) => (
                              <SelectItem key={city} value={city.toLowerCase()}>
                                {city}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="weddingDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700 font-medium">Wedding Date *</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant="outline"
                                className={cn(
                                  "w-full pl-3 text-left font-normal border-pink-200 focus:border-red-400 focus:ring-red-400",
                                  !field.value && "text-muted-foreground"
                                )}
                              >
                                {field.value ? (
                                  format(field.value, "PPP")
                                ) : (
                                  <span>Pick your wedding date</span>
                                )}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={field.value}
                              onSelect={field.onChange}
                              disabled={(date) => date < new Date()}
                              initialFocus
                              className="pointer-events-auto"
                            />
                          </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="partnerName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 font-medium">Partner's Name (Optional)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Your partner's name"
                          {...field}
                          className="border-pink-200 focus:border-red-400 focus:ring-red-400"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Optional Details Accordion */}
              <div className="border-t border-pink-100 pt-6">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="optional-details" className="border-none">
                    <AccordionTrigger className="flex items-center justify-between w-full p-4 bg-rose-50 rounded-lg hover:bg-rose-100 transition-colors hover:no-underline">
                      <span className="text-lg font-medium text-gray-800 flex items-center gap-2">
                        <span>+</span> Add Optional Info
                      </span>
                    </AccordionTrigger>

                    <AccordionContent className="mt-6 space-y-6 bg-gray-50 p-6 rounded-lg">
                      <FormField
                        control={form.control}
                        name="weddingVenue"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700 font-medium">Wedding Venue</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Your wedding venue"
                                {...field}
                                className="border-pink-200 focus:border-red-400 focus:ring-red-400"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div>
                        <FormLabel className="text-gray-700 font-medium mb-4 block">Wedding Theme / Style</FormLabel>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {weddingThemes.map((theme) => (
                            <div key={theme} className="flex items-center space-x-2">
                              <Checkbox
                                id={theme}
                                onCheckedChange={(checked) => handleThemeChange(theme, checked as boolean)}
                                className="border-pink-300 data-[state=checked]:bg-red-600 data-[state=checked]:border-red-600"
                              />
                              <label
                                htmlFor={theme}
                                className="text-sm font-medium text-gray-700 cursor-pointer"
                              >
                                {theme}
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="guestCount"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-gray-700 font-medium">Number of Guests</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="border-pink-200 focus:border-red-400 focus:ring-red-400">
                                    <SelectValue placeholder="Select guest count" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {guestCounts.map((count) => (
                                    <SelectItem key={count} value={count}>
                                      {count}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="budgetRange"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-gray-700 font-medium">Budget Range</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="border-pink-200 focus:border-red-400 focus:ring-red-400">
                                    <SelectValue placeholder="Select budget range" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {budgetRanges.map((range) => (
                                    <SelectItem key={range} value={range}>
                                      {range}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="dietaryNotes"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700 font-medium">Dietary Restrictions or Notes</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Any dietary restrictions, special requirements, or additional notes..."
                                {...field}
                                className="border-pink-200 focus:border-red-400 focus:ring-red-400"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="preferredContact"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700 font-medium">Preferred Contact Method</FormLabel>
                            <FormControl>
                              <RadioGroup
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                                className="flex flex-col space-y-2 mt-2"
                              >
                                <div className="flex items-center space-x-2">
                                  <RadioGroupItem value="whatsapp" id="whatsapp" className="border-pink-300 text-red-600" />
                                  <label htmlFor="whatsapp" className="text-sm font-medium text-gray-700 cursor-pointer">
                                    WhatsApp
                                  </label>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <RadioGroupItem value="email" id="email" className="border-pink-300 text-red-600" />
                                  <label htmlFor="email" className="text-sm font-medium text-gray-700 cursor-pointer">
                                    Email
                                  </label>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <RadioGroupItem value="phone" id="phone" className="border-pink-300 text-red-600" />
                                  <label htmlFor="phone" className="text-sm font-medium text-gray-700 cursor-pointer">
                                    Phone Call
                                  </label>
                                </div>
                              </RadioGroup>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>

              {/* Submit Buttons */}
              <div className="pt-6 space-y-3">
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-medium py-3 text-lg"
                >
                  {isLoading ? 'Saving Profile...' : 'Save & Continue'}
                </Button>
                
                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleSkip}
                  className="w-full text-gray-600 hover:text-gray-800 py-2"
                >
                  Skip for Now
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
