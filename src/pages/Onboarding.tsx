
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
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useToast } from '@/hooks/use-toast';
import { CalendarIcon, ChevronDown, ChevronUp, Heart, Sparkles } from 'lucide-react';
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
  weddingVenue: z.string().optional(),
  weddingThemes: z.array(z.string()).optional(),
  preferredContact: z.enum(['whatsapp', 'email', 'phone']).optional(),
  guestCount: z.string().optional(),
  budgetRange: z.string().optional(),
  dietaryNotes: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const Onboarding = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showMoreDetails, setShowMoreDetails] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      phoneNumber: '',
      city: '',
      partnerName: '',
      weddingVenue: '',
      weddingThemes: [],
      preferredContact: 'whatsapp',
      guestCount: '',
      budgetRange: '',
      dietaryNotes: '',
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

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    
    setTimeout(() => {
      console.log('Profile data:', data);
      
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
            <Sparkles className="w-8 h-8 text-rose-500" />
            <Heart className="w-10 h-10 text-red-600" />
            <Sparkles className="w-8 h-8 text-rose-500" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Let's Complete Your Profile!</h1>
          <p className="text-gray-600 text-lg">Help us personalize your wedding planning experience</p>
        </div>

        {/* Form */}
        <div className="wedding-card p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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

              {/* More Details Accordion */}
              <div className="border-t border-pink-100 pt-6">
                <Collapsible open={showMoreDetails} onOpenChange={setShowMoreDetails}>
                  <CollapsibleTrigger className="flex items-center justify-between w-full p-4 bg-rose-50 rounded-lg hover:bg-rose-100 transition-colors">
                    <span className="text-lg font-medium text-gray-800">Add More Details</span>
                    {showMoreDetails ? (
                      <ChevronUp className="w-5 h-5 text-gray-600" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-600" />
                    )}
                  </CollapsibleTrigger>

                  <CollapsibleContent className="mt-6 space-y-6">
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
                  </CollapsibleContent>
                </Collapsible>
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
