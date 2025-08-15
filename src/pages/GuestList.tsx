import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Users, Plus, Download, Upload, Share2, CheckCircle, XCircle, Clock, Edit, Trash2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

interface Guest {
  id: string;
  name: string;
  email: string;
  phone: string;
  group: 'family' | 'friends' | 'colleagues' | 'other';
  rsvpStatus: 'pending' | 'accepted' | 'declined';
  plusOne: boolean;
  dietaryRestrictions?: string;
}

const GuestList = () => {
  const [guests, setGuests] = useState<Guest[]>([
    {
      id: '1',
      name: 'Ahmed Hassan',
      email: 'ahmed@example.com',
      phone: '+20 123 456 7890',
      group: 'family',
      rsvpStatus: 'accepted',
      plusOne: true,
      dietaryRestrictions: 'Vegetarian'
    },
    {
      id: '2',
      name: 'Fatima Ali',
      email: 'fatima@example.com',
      phone: '+20 123 456 7891',
      group: 'friends',
      rsvpStatus: 'pending',
      plusOne: false
    },
    {
      id: '3',
      name: 'Omar Mahmoud',
      email: 'omar@example.com',
      phone: '+20 123 456 7892',
      group: 'colleagues',
      rsvpStatus: 'declined',
      plusOne: false
    }
  ]);

  const [newGuest, setNewGuest] = useState({
    name: '',
    email: '',
    phone: '',
    group: 'friends' as Guest['group'],
    plusOne: false,
    dietaryRestrictions: ''
  });

  const [isAddingGuest, setIsAddingGuest] = useState(false);
  const [editingGuest, setEditingGuest] = useState<Guest | null>(null);
  const { toast } = useToast();

  const handleAddGuest = () => {
    if (!newGuest.name || !newGuest.email) {
      toast({
        title: "Missing information",
        description: "Please fill in name and email",
        variant: "destructive"
      });
      return;
    }

    const guest: Guest = {
      id: Date.now().toString(),
      ...newGuest,
      rsvpStatus: 'pending'
    };

    setGuests(prev => [...prev, guest]);
    setNewGuest({
      name: '',
      email: '',
      phone: '',
      group: 'friends',
      plusOne: false,
      dietaryRestrictions: ''
    });
    setIsAddingGuest(false);

    toast({
      title: "Guest added",
      description: "Guest has been added to your list",
    });
  };

  const handleEditGuest = (guest: Guest) => {
    setGuests(prev => prev.map(g => g.id === guest.id ? guest : g));
    setEditingGuest(null);
    toast({
      title: "Guest updated",
      description: "Guest information has been updated",
    });
  };

  const handleDeleteGuest = (guestId: string) => {
    setGuests(prev => prev.filter(g => g.id !== guestId));
    toast({
      title: "Guest removed",
      description: "Guest has been removed from your list",
    });
  };

  const handleImportSpreadsheet = () => {
    toast({
      title: "Import feature",
      description: "Spreadsheet import will be available soon",
    });
  };

  const handleExportList = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Name,Email,Phone,Group,RSVP Status,Plus One,Dietary Restrictions\n"
      + guests.map(g => `${g.name},${g.email},${g.phone},${g.group},${g.rsvpStatus},${g.plusOne},${g.dietaryRestrictions || ''}`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "guest_list.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: "List exported",
      description: "Guest list has been exported to CSV",
    });
  };

  const handleShareRSVPForm = () => {
    const rsvpLink = `${window.location.origin}/rsvp/wedding-123`;
    navigator.clipboard.writeText(rsvpLink);
    toast({
      title: "RSVP link copied",
      description: "Share this link with your guests for easy RSVP",
    });
  };

  const getStatusIcon = (status: Guest['rsvpStatus']) => {
    switch (status) {
      case 'accepted':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'declined':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4 text-orange-600" />;
    }
  };

  const getStatusBadge = (status: Guest['rsvpStatus']) => {
    const variants = {
      accepted: 'default',
      declined: 'destructive',
      pending: 'secondary'
    } as const;

    return (
      <Badge variant={variants[status]} className="flex items-center gap-1">
        {getStatusIcon(status)}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const stats = {
    total: guests.length,
    accepted: guests.filter(g => g.rsvpStatus === 'accepted').length,
    declined: guests.filter(g => g.rsvpStatus === 'declined').length,
    pending: guests.filter(g => g.rsvpStatus === 'pending').length,
    withPlusOne: guests.filter(g => g.plusOne && g.rsvpStatus === 'accepted').length
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-foreground">Guest List & RSVP</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Manage your wedding guest list and track RSVPs effortlessly
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{stats.total}</div>
            <div className="text-sm text-muted-foreground">Total Guests</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{stats.accepted}</div>
            <div className="text-sm text-muted-foreground">Accepted</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">{stats.declined}</div>
            <div className="text-sm text-muted-foreground">Declined</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">{stats.pending}</div>
            <div className="text-sm text-muted-foreground">Pending</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">{stats.withPlusOne}</div>
            <div className="text-sm text-muted-foreground">Plus Ones</div>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4">
        <Dialog open={isAddingGuest} onOpenChange={setIsAddingGuest}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Guest
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Guest</DialogTitle>
              <DialogDescription>
                Add a guest to your wedding list
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    value={newGuest.name}
                    onChange={(e) => setNewGuest(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Full name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newGuest.email}
                    onChange={(e) => setNewGuest(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="email@example.com"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={newGuest.phone}
                    onChange={(e) => setNewGuest(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="+20 123 456 7890"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="group">Group</Label>
                  <Select 
                    value={newGuest.group} 
                    onValueChange={(value: Guest['group']) => setNewGuest(prev => ({ ...prev, group: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="family">Family</SelectItem>
                      <SelectItem value="friends">Friends</SelectItem>
                      <SelectItem value="colleagues">Colleagues</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="plusOne"
                  checked={newGuest.plusOne}
                  onChange={(e) => setNewGuest(prev => ({ ...prev, plusOne: e.target.checked }))}
                />
                <Label htmlFor="plusOne">Allow Plus One</Label>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dietary">Dietary Restrictions</Label>
                <Input
                  id="dietary"
                  value={newGuest.dietaryRestrictions}
                  onChange={(e) => setNewGuest(prev => ({ ...prev, dietaryRestrictions: e.target.value }))}
                  placeholder="Any dietary restrictions..."
                />
              </div>

              <div className="flex gap-2">
                <Button onClick={handleAddGuest} className="flex-1">
                  Add Guest
                </Button>
                <Button variant="outline" onClick={() => setIsAddingGuest(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <Button variant="outline" onClick={handleImportSpreadsheet}>
          <Upload className="w-4 h-4 mr-2" />
          Import Spreadsheet
        </Button>

        <Button variant="outline" onClick={handleExportList}>
          <Download className="w-4 h-4 mr-2" />
          Export List
        </Button>

        <Button variant="outline" onClick={handleShareRSVPForm}>
          <Share2 className="w-4 h-4 mr-2" />
          Share RSVP Form
        </Button>
      </div>

      {/* Guest List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            Guest List
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">All ({stats.total})</TabsTrigger>
              <TabsTrigger value="accepted">Accepted ({stats.accepted})</TabsTrigger>
              <TabsTrigger value="pending">Pending ({stats.pending})</TabsTrigger>
              <TabsTrigger value="declined">Declined ({stats.declined})</TabsTrigger>
              <TabsTrigger value="family">Family</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="space-y-4">
              {guests.map((guest) => (
                <div key={guest.id} className="border rounded-lg p-4 flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4">
                      <div>
                        <h3 className="font-semibold">{guest.name}</h3>
                        <p className="text-sm text-muted-foreground">{guest.email}</p>
                        {guest.phone && (
                          <p className="text-sm text-muted-foreground">{guest.phone}</p>
                        )}
                      </div>
                      <Badge variant="outline">{guest.group}</Badge>
                      {guest.plusOne && (
                        <Badge variant="secondary">Plus One</Badge>
                      )}
                      {getStatusBadge(guest.rsvpStatus)}
                    </div>
                    {guest.dietaryRestrictions && (
                      <p className="text-sm text-muted-foreground mt-2">
                        Dietary: {guest.dietaryRestrictions}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setEditingGuest(guest)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteGuest(guest.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </TabsContent>
            
            <TabsContent value="accepted" className="space-y-4">
              {guests.filter(g => g.rsvpStatus === 'accepted').map((guest) => (
                <div key={guest.id} className="border rounded-lg p-4 flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4">
                      <div>
                        <h3 className="font-semibold">{guest.name}</h3>
                        <p className="text-sm text-muted-foreground">{guest.email}</p>
                        {guest.phone && (
                          <p className="text-sm text-muted-foreground">{guest.phone}</p>
                        )}
                      </div>
                      <Badge variant="outline">{guest.group}</Badge>
                      {guest.plusOne && (
                        <Badge variant="secondary">Plus One</Badge>
                      )}
                      {getStatusBadge(guest.rsvpStatus)}
                    </div>
                    {guest.dietaryRestrictions && (
                      <p className="text-sm text-muted-foreground mt-2">
                        Dietary: {guest.dietaryRestrictions}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setEditingGuest(guest)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteGuest(guest.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </TabsContent>

            <TabsContent value="pending" className="space-y-4">
              {guests.filter(g => g.rsvpStatus === 'pending').map((guest) => (
                <div key={guest.id} className="border rounded-lg p-4 flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4">
                      <div>
                        <h3 className="font-semibold">{guest.name}</h3>
                        <p className="text-sm text-muted-foreground">{guest.email}</p>
                        {guest.phone && (
                          <p className="text-sm text-muted-foreground">{guest.phone}</p>
                        )}
                      </div>
                      <Badge variant="outline">{guest.group}</Badge>
                      {guest.plusOne && (
                        <Badge variant="secondary">Plus One</Badge>
                      )}
                      {getStatusBadge(guest.rsvpStatus)}
                    </div>
                    {guest.dietaryRestrictions && (
                      <p className="text-sm text-muted-foreground mt-2">
                        Dietary: {guest.dietaryRestrictions}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setEditingGuest(guest)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteGuest(guest.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </TabsContent>

            <TabsContent value="declined" className="space-y-4">
              {guests.filter(g => g.rsvpStatus === 'declined').map((guest) => (
                <div key={guest.id} className="border rounded-lg p-4 flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4">
                      <div>
                        <h3 className="font-semibold">{guest.name}</h3>
                        <p className="text-sm text-muted-foreground">{guest.email}</p>
                        {guest.phone && (
                          <p className="text-sm text-muted-foreground">{guest.phone}</p>
                        )}
                      </div>
                      <Badge variant="outline">{guest.group}</Badge>
                      {guest.plusOne && (
                        <Badge variant="secondary">Plus One</Badge>
                      )}
                      {getStatusBadge(guest.rsvpStatus)}
                    </div>
                    {guest.dietaryRestrictions && (
                      <p className="text-sm text-muted-foreground mt-2">
                        Dietary: {guest.dietaryRestrictions}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setEditingGuest(guest)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteGuest(guest.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </TabsContent>

            <TabsContent value="family" className="space-y-4">
              {guests.filter(g => g.group === 'family').map((guest) => (
                <div key={guest.id} className="border rounded-lg p-4 flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4">
                      <div>
                        <h3 className="font-semibold">{guest.name}</h3>
                        <p className="text-sm text-muted-foreground">{guest.email}</p>
                        {guest.phone && (
                          <p className="text-sm text-muted-foreground">{guest.phone}</p>
                        )}
                      </div>
                      <Badge variant="outline">{guest.group}</Badge>
                      {guest.plusOne && (
                        <Badge variant="secondary">Plus One</Badge>
                      )}
                      {getStatusBadge(guest.rsvpStatus)}
                    </div>
                    {guest.dietaryRestrictions && (
                      <p className="text-sm text-muted-foreground mt-2">
                        Dietary: {guest.dietaryRestrictions}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setEditingGuest(guest)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteGuest(guest.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Edit Guest Dialog */}
      <Dialog open={!!editingGuest} onOpenChange={() => setEditingGuest(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Guest</DialogTitle>
          </DialogHeader>
          {editingGuest && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input
                    value={editingGuest.name}
                    onChange={(e) => setEditingGuest(prev => prev ? { ...prev, name: e.target.value } : null)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>RSVP Status</Label>
                  <Select 
                    value={editingGuest.rsvpStatus} 
                    onValueChange={(value: Guest['rsvpStatus']) => 
                      setEditingGuest(prev => prev ? { ...prev, rsvpStatus: value } : null)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="accepted">Accepted</SelectItem>
                      <SelectItem value="declined">Declined</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button onClick={() => handleEditGuest(editingGuest)} className="flex-1">
                  Save Changes
                </Button>
                <Button variant="outline" onClick={() => setEditingGuest(null)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default GuestList;
