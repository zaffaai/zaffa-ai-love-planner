import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Heart, MessageCircle, Share2, Plus, Image, Video, TrendingUp, Clock, Users, Filter } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

interface Post {
  id: string;
  author: {
    name: string;
    avatar: string;
    city: string;
  };
  content: string;
  images?: string[];
  video?: string;
  likes: number;
  comments: number;
  timestamp: string;
  category: 'planning' | 'dresses' | 'venues' | 'decor' | 'photography' | 'advice';
  isLiked: boolean;
}

const Community = () => {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: '1',
      author: {
        name: 'Yasmin Ahmed',
        avatar: '/lovable-uploads/1154e9d8-a4c1-4793-82df-8ec23c6b5cab.png',
        city: 'Cairo'
      },
      content: 'Just had the most amazing dress fitting! Found the perfect gown after trying on 15 different styles. To all brides still searching - trust the process, you\'ll know when you find "the one" ✨',
      images: ['/lovable-uploads/1154e9d8-a4c1-4793-82df-8ec23c6b5cab.png'],
      likes: 24,
      comments: 8,
      timestamp: '2 hours ago',
      category: 'dresses',
      isLiked: false
    },
    {
      id: '2',
      author: {
        name: 'Nour Hassan',
        avatar: '/lovable-uploads/1154e9d8-a4c1-4793-82df-8ec23c6b5cab.png',
        city: 'Alexandria'
      },
      content: 'Planning tip: Create a shared Pinterest board with your partner! It helped us stay aligned on our vision and made vendor meetings so much easier. What tools are you using for planning?',
      likes: 18,
      comments: 12,
      timestamp: '5 hours ago',
      category: 'planning',
      isLiked: true
    },
    {
      id: '3',
      author: {
        name: 'Maha Khaled',
        avatar: '/lovable-uploads/1154e9d8-a4c1-4793-82df-8ec23c6b5cab.png',
        city: 'Giza'
      },
      content: 'Our venue tour at Four Seasons was absolutely magical! The garden ceremony space exceeded all expectations. Still can\'t believe we\'re getting married there in 3 months! 💕',
      images: ['/lovable-uploads/1154e9d8-a4c1-4793-82df-8ec23c6b5cab.png', '/lovable-uploads/1154e9d8-a4c1-4793-82df-8ec23c6b5cab.png'],
      likes: 31,
      comments: 15,
      timestamp: '1 day ago',
      category: 'venues',
      isLiked: false
    }
  ]);

  const [newPost, setNewPost] = useState({
    content: '',
    category: 'planning' as Post['category'],
    images: [] as File[]
  });

  const [sortBy, setSortBy] = useState('recent');
  const [filterBy, setFilterBy] = useState('all');
  const [isCreatingPost, setIsCreatingPost] = useState(false);
  const { toast } = useToast();

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            isLiked: !post.isLiked 
          }
        : post
    ));
  };

  const handleCreatePost = () => {
    if (!newPost.content.trim()) {
      toast({
        title: "Missing content",
        description: "Please write something to share with the community",
        variant: "destructive"
      });
      return;
    }

    const post: Post = {
      id: Date.now().toString(),
      author: {
        name: 'You',
        avatar: '/lovable-uploads/1154e9d8-a4c1-4793-82df-8ec23c6b5cab.png',
        city: 'Cairo'
      },
      content: newPost.content,
      images: newPost.images.length > 0 ? ['/lovable-uploads/1154e9d8-a4c1-4793-82df-8ec23c6b5cab.png'] : undefined,
      likes: 0,
      comments: 0,
      timestamp: 'Just now',
      category: newPost.category,
      isLiked: false
    };

    setPosts(prev => [post, ...prev]);
    setNewPost({ content: '', category: 'planning', images: [] });
    setIsCreatingPost(false);

    toast({
      title: "Post shared",
      description: "Your post has been shared with the community",
    });
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setNewPost(prev => ({ ...prev, images: [...prev.images, ...files] }));
  };

  const getCategoryBadgeColor = (category: Post['category']) => {
    const colors = {
      planning: 'bg-blue-100 text-blue-800',
      dresses: 'bg-pink-100 text-pink-800',
      venues: 'bg-green-100 text-green-800',
      decor: 'bg-purple-100 text-purple-800',
      photography: 'bg-orange-100 text-orange-800',
      advice: 'bg-yellow-100 text-yellow-800'
    };
    return colors[category];
  };

  const filteredPosts = posts.filter(post => 
    filterBy === 'all' || post.category === filterBy
  );

  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (sortBy === 'popular') {
      return b.likes - a.likes;
    }
    return 0; // Keep original order for 'recent'
  });

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-foreground">Bride Community</h1>
        <p className="text-xl text-muted-foreground">
          Connect with fellow brides, share experiences, and get inspired
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <Users className="w-8 h-8 mx-auto mb-2 text-primary" />
            <div className="text-2xl font-bold">1,247</div>
            <div className="text-sm text-muted-foreground">Active Brides</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <MessageCircle className="w-8 h-8 mx-auto mb-2 text-primary" />
            <div className="text-2xl font-bold">5,623</div>
            <div className="text-sm text-muted-foreground">Posts Shared</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Heart className="w-8 h-8 mx-auto mb-2 text-primary" />
            <div className="text-2xl font-bold">12,450</div>
            <div className="text-sm text-muted-foreground">Likes Given</div>
          </CardContent>
        </Card>
      </div>

      {/* Create Post & Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <Dialog open={isCreatingPost} onOpenChange={setIsCreatingPost}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Share Your Story
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Share with the Community</DialogTitle>
              <DialogDescription>
                Share your wedding planning journey, tips, or ask for advice
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="category">Category</label>
                <Select 
                  value={newPost.category} 
                  onValueChange={(value: Post['category']) => setNewPost(prev => ({ ...prev, category: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="planning">Planning</SelectItem>
                    <SelectItem value="dresses">Dresses</SelectItem>
                    <SelectItem value="venues">Venues</SelectItem>
                    <SelectItem value="decor">Decor</SelectItem>
                    <SelectItem value="photography">Photography</SelectItem>
                    <SelectItem value="advice">Advice</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Textarea
                placeholder="What would you like to share with fellow brides?"
                value={newPost.content}
                onChange={(e) => setNewPost(prev => ({ ...prev, content: e.target.value }))}
                rows={4}
              />

              <div className="flex gap-4">
                <div>
                  <input
                    type="file"
                    id="postImages"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <label htmlFor="postImages" className="cursor-pointer">
                    <Button variant="outline" type="button">
                      <Image className="w-4 h-4 mr-2" />
                      Add Photos
                    </Button>
                  </label>
                </div>
                
                <Button variant="outline">
                  <Video className="w-4 h-4 mr-2" />
                  Add Video
                </Button>
              </div>

              {newPost.images.length > 0 && (
                <div className="text-sm text-muted-foreground">
                  {newPost.images.length} image(s) selected
                </div>
              )}

              <div className="flex gap-2">
                <Button onClick={handleCreatePost} className="flex-1">
                  Share Post
                </Button>
                <Button variant="outline" onClick={() => setIsCreatingPost(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <div className="flex gap-4">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recent">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Most Recent
                </div>
              </SelectItem>
              <SelectItem value="popular">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Most Popular
                </div>
              </SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterBy} onValueChange={setFilterBy}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  All Posts
                </div>
              </SelectItem>
              <SelectItem value="planning">Planning</SelectItem>
              <SelectItem value="dresses">Dresses</SelectItem>
              <SelectItem value="venues">Venues</SelectItem>
              <SelectItem value="decor">Decor</SelectItem>
              <SelectItem value="photography">Photography</SelectItem>
              <SelectItem value="advice">Advice</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Posts Feed */}
      <div className="space-y-6">
        {sortedPosts.map((post) => (
          <Card key={post.id} className="wedding-card">
            <CardContent className="p-6">
              {/* Post Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={post.author.avatar} alt={post.author.name} />
                    <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{post.author.name}</h3>
                    <p className="text-sm text-muted-foreground">{post.author.city} • {post.timestamp}</p>
                  </div>
                </div>
                <Badge className={getCategoryBadgeColor(post.category)}>
                  {post.category.charAt(0).toUpperCase() + post.category.slice(1)}
                </Badge>
              </div>

              {/* Post Content */}
              <p className="mb-4 text-foreground leading-relaxed">{post.content}</p>

              {/* Post Images */}
              {post.images && post.images.length > 0 && (
                <div className={`grid gap-2 mb-4 ${
                  post.images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'
                }`}>
                  {post.images.map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={`Post image ${index + 1}`}
                      className="rounded-lg object-cover w-full h-48"
                    />
                  ))}
                </div>
              )}

              {/* Post Actions */}
              <div className="flex items-center justify-between pt-4 border-t">
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-2 ${
                      post.isLiked ? 'text-red-600' : 'text-muted-foreground'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-current' : ''}`} />
                    {post.likes}
                  </Button>

                  <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground">
                    <MessageCircle className="w-4 h-4" />
                    {post.comments}
                  </Button>
                </div>

                <Button variant="ghost" size="sm" className="text-muted-foreground">
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Community;