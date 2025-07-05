
import React, { useState } from 'react';
import { Plus, Upload, Copy, Share, Heart, ExternalLink, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import Header from '@/components/Header';

interface GiftItem {
  id: string;
  name: string;
  image?: string;
  quantity: number;
  note?: string;
  productLink?: string;
  priority: 'low' | 'medium' | 'high';
  enableFinancialSupport: boolean;
  instapayUsername?: string;
  mobileNumber?: string;
  reserved: boolean;
  reservedBy?: string;
}

const Wishes = () => {
  const { toast } = useToast();
  const [giftItems, setGiftItems] = useState<GiftItem[]>([
    {
      id: '1',
      name: 'Coffee Machine',
      quantity: 1,
      note: 'We love our morning coffee!',
      priority: 'high',
      enableFinancialSupport: false,
      reserved: false
    },
    {
      id: '2',
      name: 'Dinner Set for 12',
      quantity: 1,
      note: 'Elegant white porcelain preferred',
      priority: 'medium',
      enableFinancialSupport: true,
      instapayUsername: 'nada_wedding',
      reserved: false
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newItem, setNewItem] = useState({
    name: '',
    quantity: 1,
    note: '',
    productLink: '',
    priority: 'medium' as const,
    enableFinancialSupport: false,
    instapayUsername: '',
    mobileNumber: ''
  });

  const shareableLink = 'https://zaffa.ai/u/nada/wishes';

  const handleAddItem = () => {
    if (!newItem.name.trim()) {
      toast({
        title: "Error",
        description: "Item name is required",
        variant: "destructive"
      });
      return;
    }

    const item: GiftItem = {
      id: Date.now().toString(),
      name: newItem.name,
      quantity: newItem.quantity,
      note: newItem.note,
      productLink: newItem.productLink,
      priority: newItem.priority,
      enableFinancialSupport: newItem.enableFinancialSupport,
      instapayUsername: newItem.instapayUsername,
      mobileNumber: newItem.mobileNumber,
      reserved: false
    };

    setGiftItems([...giftItems, item]);
    setNewItem({
      name: '',
      quantity: 1,
      note: '',
      productLink: '',
      priority: 'medium',
      enableFinancialSupport: false,
      instapayUsername: '',
      mobileNumber: ''
    });
    setShowAddForm(false);

    toast({
      title: "Success",
      description: "Gift item added to your wishlist!",
    });
  };

  const handleReserveItem = (itemId: string) => {
    setGiftItems(items =>
      items.map(item =>
        item.id === itemId
          ? { ...item, reserved: true, reservedBy: 'Current User' }
          : item
      )
    );

    toast({
      title: "Reserved!",
      description: "You've reserved this item. The couple will be notified!",
    });
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(shareableLink);
    toast({
      title: "Link Copied!",
      description: "Share this link with friends and family",
    });
  };

  const shareOnWhatsApp = () => {
    const message = `Check out our wedding wishlist: ${shareableLink}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      <Header title="Wishes & Wants" />
      
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Header Section */}
        <div className="text-center space-y-4">
          <div className="flex justify-center items-center gap-2">
            <Heart className="w-6 h-6 text-red-600" />
            <h1 className="text-2xl font-bold text-gray-900">Our Wedding Wishlist</h1>
            <Heart className="w-6 h-6 text-red-600" />
          </div>
          <p className="text-gray-600">Help us start our new life together with these special gifts</p>
          
          {/* Share Section */}
          <div className="bg-white rounded-lg p-4 border border-pink-100">
            <p className="text-sm text-gray-600 mb-3">Share your wishlist:</p>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="flex-1 flex items-center gap-2 p-2 bg-gray-50 rounded border text-sm">
                <span className="truncate">{shareableLink}</span>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={copyShareLink}>
                  <Copy size={16} className="mr-1" />
                  Copy
                </Button>
                <Button variant="outline" size="sm" onClick={shareOnWhatsApp}>
                  <Share size={16} className="mr-1" />
                  WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Add New Item Button */}
        <div className="flex justify-center">
          <Dialog open={showAddForm} onOpenChange={setShowAddForm}>
            <DialogTrigger asChild>
              <Button className="bg-red-600 hover:bg-red-700 text-white">
                <Plus size={16} className="mr-2" />
                Add Gift Item
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Gift Item</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Item Name *
                  </label>
                  <Input
                    value={newItem.name}
                    onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                    placeholder="e.g., Coffee Machine"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Quantity Needed
                  </label>
                  <Input
                    type="number"
                    min="1"
                    value={newItem.quantity}
                    onChange={(e) => setNewItem({...newItem, quantity: parseInt(e.target.value) || 1})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Priority
                  </label>
                  <Select value={newItem.priority} onValueChange={(value: any) => setNewItem({...newItem, priority: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Note/Description
                  </label>
                  <Textarea
                    value={newItem.note}
                    onChange={(e) => setNewItem({...newItem, note: e.target.value})}
                    placeholder="Any specific details or preferences..."
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Product Link (Optional)
                  </label>
                  <Input
                    value={newItem.productLink}
                    onChange={(e) => setNewItem({...newItem, productLink: e.target.value})}
                    placeholder="https://..."
                  />
                </div>

                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Enable Financial Support?</p>
                    <p className="text-sm text-gray-600">Allow people to contribute money instead</p>
                  </div>
                  <Switch
                    checked={newItem.enableFinancialSupport}
                    onCheckedChange={(checked) => setNewItem({...newItem, enableFinancialSupport: checked})}
                  />
                </div>

                {newItem.enableFinancialSupport && (
                  <div className="space-y-3 p-3 bg-blue-50 rounded-lg">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        InstaPay Username
                      </label>
                      <Input
                        value={newItem.instapayUsername}
                        onChange={(e) => setNewItem({...newItem, instapayUsername: e.target.value})}
                        placeholder="@your_instapay"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Mobile Number
                      </label>
                      <Input
                        value={newItem.mobileNumber}
                        onChange={(e) => setNewItem({...newItem, mobileNumber: e.target.value})}
                        placeholder="+20 100 123 4567"
                      />
                    </div>
                  </div>
                )}

                <div className="flex gap-2 pt-4">
                  <Button onClick={handleAddItem} className="flex-1 bg-red-600 hover:bg-red-700">
                    Add Item
                  </Button>
                  <Button variant="outline" onClick={() => setShowAddForm(false)} className="flex-1">
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Gift Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {giftItems.map((item) => (
            <Card key={item.id} className="relative overflow-hidden">
              {item.reserved && (
                <div className="absolute top-2 right-2 z-10">
                  <Badge className="bg-green-100 text-green-800 border-green-200">
                    Reserved
                  </Badge>
                </div>
              )}
              
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg font-semibold text-gray-900 leading-tight">
                    {item.name}
                  </CardTitle>
                  <Badge className={`ml-2 ${getPriorityColor(item.priority)} text-xs`}>
                    {item.priority}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-3">
                {item.quantity > 1 && (
                  <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                )}
                
                {item.note && (
                  <p className="text-sm text-gray-600">{item.note}</p>
                )}
                
                {item.productLink && (
                  <a
                    href={item.productLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800"
                  >
                    <ExternalLink size={14} className="mr-1" />
                    View Product
                  </a>
                )}

                <div className="flex gap-2 pt-2">
                  {!item.reserved && (
                    <Button
                      size="sm"
                      onClick={() => handleReserveItem(item.id)}
                      className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                    >
                      I'll Get This!
                    </Button>
                  )}
                  
                  {item.enableFinancialSupport && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-blue-200 text-blue-600 hover:bg-blue-50"
                    >
                      <DollarSign size={14} className="mr-1" />
                      Contribute
                    </Button>
                  )}
                </div>

                {item.enableFinancialSupport && (item.instapayUsername || item.mobileNumber) && (
                  <div className="text-xs text-gray-500 bg-blue-50 p-2 rounded">
                    {item.instapayUsername && <p>InstaPay: {item.instapayUsername}</p>}
                    {item.mobileNumber && <p>Mobile: {item.mobileNumber}</p>}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {giftItems.length === 0 && (
          <div className="text-center py-12">
            <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No items yet</h3>
            <p className="text-gray-600 mb-4">Start building your wishlist by adding your first item!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishes;
