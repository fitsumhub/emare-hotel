import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { User, Mail, Phone, Calendar, Star, Award, Settings, Bell, Shield, LogOut } from 'lucide-react';

const Profile: React.FC = () => {
  const { user, logout, updateProfile } = useAuth();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<{
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    notifications: boolean;
    newsletter: boolean;
  }>({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    notifications: user?.preferences.notifications ?? true,
    newsletter: user?.preferences.newsletter ?? true
  });

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Please log in to view your profile</h2>
        </div>
      </div>
    );
  }

  const handleSave = async () => {
    const success = await updateProfile({
      firstName: formData.firstName,
      lastName: formData.lastName,
      phone: formData.phone,
      preferences: {
        notifications: formData.notifications,
        newsletter: formData.newsletter,
        language: user.preferences.language
      }
    });

    if (success) {
      toast({
        title: "Profile updated",
        description: "Your profile has been updated successfully.",
      });
      setIsEditing(false);
    } else {
      toast({
        title: "Update failed",
        description: "Failed to update profile. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleLogout = () => {
    logout();
    toast({
      title: "Logged out",
      description: "You have been logged out successfully.",
    });
  };

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const getMembershipLevel = (points: number) => {
    if (points >= 1000) return { level: 'Platinum', color: 'bg-purple-500' };
    if (points >= 500) return { level: 'Gold', color: 'bg-yellow-500' };
    if (points >= 100) return { level: 'Silver', color: 'bg-gray-400' };
    return { level: 'Bronze', color: 'bg-orange-500' };
  };

  const membership = getMembershipLevel(user.loyaltyPoints);

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container-responsive max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Profile</h1>
          <p className="text-muted-foreground">Manage your account and preferences</p>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="loyalty">Loyalty Program</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback className="text-lg">
                        {getInitials(user.firstName, user.lastName)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-2xl">
                        {user.firstName} {user.lastName}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        {user.email}
                      </CardDescription>
                      <Badge className={`${membership.color} text-white mt-2`}>
                        {membership.level} Member
                      </Badge>
                    </div>
                  </div>
                  <Button
                    onClick={() => setIsEditing(!isEditing)}
                    variant={isEditing ? "outline" : "default"}
                  >
                    {isEditing ? 'Cancel' : 'Edit Profile'}
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                        disabled={!isEditing}
                      />
                    </div>

                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                        disabled={!isEditing}
                      />
                    </div>

                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        disabled
                        className="bg-muted"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Email cannot be changed
                      </p>
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h3 className="font-semibold mb-3 flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        Account Information
                      </h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Member since:</span>
                          <span>{new Date(user.memberSince).toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Loyalty points:</span>
                          <span className="font-semibold text-primary">{user.loyaltyPoints}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Membership level:</span>
                          <Badge variant="outline" className={membership.color}>
                            {membership.level}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {isEditing && (
                  <div className="flex gap-4">
                    <Button onClick={handleSave}>Save Changes</Button>
                    <Button variant="outline" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="loyalty" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Loyalty Program
                </CardTitle>
                <CardDescription>
                  Earn points with every stay and enjoy exclusive benefits
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">
                    {user.loyaltyPoints}
                  </div>
                  <p className="text-muted-foreground">Loyalty Points</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl mb-2">🏆</div>
                    <h3 className="font-semibold">Bronze</h3>
                    <p className="text-sm text-muted-foreground">0 - 99 points</p>
                    <Badge variant="outline" className="mt-2">
                      {user.loyaltyPoints < 100 ? 'Current' : 'Achieved'}
                    </Badge>
                  </div>

                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl mb-2">🥈</div>
                    <h3 className="font-semibold">Silver</h3>
                    <p className="text-sm text-muted-foreground">100 - 499 points</p>
                    <Badge variant="outline" className="mt-2">
                      {user.loyaltyPoints >= 100 && user.loyaltyPoints < 500 ? 'Current' : user.loyaltyPoints >= 500 ? 'Achieved' : 'Locked'}
                    </Badge>
                  </div>

                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl mb-2">🥇</div>
                    <h3 className="font-semibold">Gold</h3>
                    <p className="text-sm text-muted-foreground">500 - 999 points</p>
                    <Badge variant="outline" className="mt-2">
                      {user.loyaltyPoints >= 500 && user.loyaltyPoints < 1000 ? 'Current' : user.loyaltyPoints >= 1000 ? 'Achieved' : 'Locked'}
                    </Badge>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-6 rounded-lg">
                  <h3 className="font-semibold mb-3">How to Earn Points</h3>
                  <ul className="space-y-2 text-sm">
                    <li>• Book a room: 50 points per night</li>
                    <li>• Order food: 10 points per 100 ETB spent</li>
                    <li>• Write a review: 25 points</li>
                    <li>• Refer a friend: 100 points</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Account Settings
                </CardTitle>
                <CardDescription>
                  Manage your preferences and account settings
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="flex items-center gap-2">
                        <Bell className="h-4 w-4" />
                        Push Notifications
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Receive notifications about your bookings and offers
                      </p>
                    </div>
                    <Switch
                      checked={formData.notifications}
                      onCheckedChange={(checked) =>
                        setFormData(prev => ({ ...prev, notifications: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        Newsletter
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Receive our monthly newsletter with special offers
                      </p>
                    </div>
                    <Switch
                      checked={formData.newsletter}
                      onCheckedChange={(checked) =>
                        setFormData(prev => ({ ...prev, newsletter: checked }))
                      }
                    />
                  </div>
                </div>

                <div className="pt-6 border-t">
                  <Button
                    onClick={handleSave}
                    className="mr-4"
                  >
                    Save Preferences
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-red-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-600">
                  <Shield className="h-5 w-5" />
                  Danger Zone
                </CardTitle>
                <CardDescription>
                  Irreversible actions that affect your account
                </CardDescription>
              </CardHeader>

              <CardContent>
                <Button
                  onClick={handleLogout}
                  variant="destructive"
                  className="flex items-center gap-2"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Profile;