
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Star, Calendar, Image, Users, MessageSquare, Camera, Clock } from 'lucide-react';
import Header from '@/components/Header';

const VendorDashboard = () => {
  // Mock data - in real app this would come from API/state
  const vendorData = {
    name: 'Sarah\'s Bridal Boutique',
    category: 'Dress Designer',
    city: 'Los Angeles',
    profileCompletion: 75,
    supportCount: 12,
    reviewCount: 8,
    timeSlots: 3,
    recentReviews: [
      {
        id: 1,
        rating: 5,
        date: '2 days ago',
        snippet: 'Amazing service! Sarah helped me find the perfect dress...',
        customerName: 'Emma'
      },
      {
        id: 2,
        rating: 4,
        date: '1 week ago',
        snippet: 'Professional and accommodating. Great selection...',
        customerName: 'Lisa'
      }
    ],
    portfolioPhotos: 7
  };

  const isProfileIncomplete = vendorData.profileCompletion < 100;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Dashboard" />
      
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Welcome Header */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back, {vendorData.name}
          </h1>
          <p className="text-gray-600">
            {vendorData.category} | {vendorData.city}
          </p>
        </div>

        {/* Profile Status Card */}
        <Card className="border-gray-200">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg text-gray-900">Profile Status</CardTitle>
              <Badge variant={isProfileIncomplete ? "destructive" : "default"} className="bg-blue-100 text-blue-800">
                {vendorData.profileCompletion}% Complete
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Progress value={vendorData.profileCompletion} className="h-3" />
            {isProfileIncomplete && (
              <div className="space-y-3">
                <p className="text-sm text-gray-600">
                  Add photos and complete your profile to attract more clients
                </p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Complete Profile
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Portfolio Preview */}
        <Card className="border-gray-200">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg text-gray-900 flex items-center gap-2">
                <Image size={20} />
                Portfolio
              </CardTitle>
              <Badge variant="outline" className="text-gray-600">
                {vendorData.portfolioPhotos} photos
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                  <Camera size={24} className="text-gray-400" />
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full border-gray-300 hover:bg-gray-50">
              Manage Photos
            </Button>
          </CardContent>
        </Card>

        {/* Availability Overview */}
        <Card className="border-gray-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-gray-900 flex items-center gap-2">
              <Calendar size={20} />
              Availability
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Clock size={18} className="text-blue-600" />
              <span className="text-gray-700">
                You have {vendorData.timeSlots} time slots this week
              </span>
            </div>
            <Button variant="outline" className="w-full border-gray-300 hover:bg-gray-50">
              Manage Availability
            </Button>
          </CardContent>
        </Card>

        {/* Reviews Preview */}
        <Card className="border-gray-200">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg text-gray-900 flex items-center gap-2">
                <MessageSquare size={20} />
                Reviews
              </CardTitle>
              <Badge variant="outline" className="text-gray-600">
                {vendorData.reviewCount} total
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {vendorData.recentReviews.map((review) => (
                <div key={review.id} className="border-l-4 border-blue-200 pl-4 py-2">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="flex">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                  <p className="text-sm text-gray-700 line-clamp-2">
                    "{review.snippet}"
                  </p>
                  <p className="text-xs text-gray-500 mt-1">- {review.customerName}</p>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full border-gray-300 hover:bg-gray-50">
              View All Reviews
            </Button>
          </CardContent>
        </Card>

        {/* Support Stats */}
        <Card className="border-gray-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-gray-900 flex items-center gap-2">
              <Users size={20} />
              Support Stats
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center py-4">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {vendorData.supportCount}
              </div>
              <p className="text-gray-600">
                users supported your page this month
              </p>
            </div>
            <Button variant="outline" className="w-full border-gray-300 hover:bg-gray-50">
              View Insights
            </Button>
          </CardContent>
        </Card>

        {/* Call to Action Card */}
        {isProfileIncomplete && (
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="pt-6 text-center space-y-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <Camera size={24} className="text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Add photos to attract more users
                </h3>
                <p className="text-sm text-gray-600">
                  Profiles with photos get 3x more engagement
                </p>
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                Add Photos Now
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default VendorDashboard;
