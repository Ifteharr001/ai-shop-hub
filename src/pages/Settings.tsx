import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { 
  User, 
  Settings2, 
  Bell, 
  CreditCard, 
  Shield, 
  Camera,
  Facebook,
  Instagram,
  MessageCircle,
  Check,
  X,
  Crown
} from "lucide-react";

type TabType = "profile" | "integrations" | "notifications" | "billing" | "security";

const menuItems = [
  { id: "profile" as TabType, label: "Profile", icon: User },
  { id: "integrations" as TabType, label: "Integrations", icon: Settings2 },
  { id: "notifications" as TabType, label: "Notifications", icon: Bell },
  { id: "billing" as TabType, label: "Billing", icon: CreditCard },
  { id: "security" as TabType, label: "Security", icon: Shield },
];

const integrations = [
  { name: "Facebook Page", icon: Facebook, connected: true, color: "text-blue-600" },
  { name: "Instagram", icon: Instagram, connected: false, color: "text-pink-600" },
  { name: "WhatsApp Business", icon: MessageCircle, connected: true, color: "text-green-600" },
];

const billingHistory = [
  { date: "2024-01-15", amount: "$29.99", status: "Paid" },
  { date: "2023-12-15", amount: "$29.99", status: "Paid" },
  { date: "2023-11-15", amount: "$29.99", status: "Paid" },
];

export default function Settings() {
  const [activeTab, setActiveTab] = useState<TabType>("profile");
  const [notifications, setNotifications] = useState({
    newMessages: true,
    newOrders: true,
    paymentReminders: false,
  });
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const { toast } = useToast();

  const handleSaveProfile = () => {
    toast({
      title: "Profile Updated",
      description: "Your profile settings have been saved successfully.",
    });
  };

  const handleSaveNotifications = () => {
    toast({
      title: "Notifications Updated",
      description: "Your notification preferences have been saved.",
    });
  };

  const handleSavePassword = () => {
    toast({
      title: "Password Changed",
      description: "Your password has been updated successfully.",
    });
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "profile":
        return (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-2">Profile Settings</h2>
              <p className="text-muted-foreground">Manage your personal information and business details.</p>
            </div>

            {/* Profile Picture */}
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src="/src/assets/user-avatar.jpg" alt="Profile" />
                <AvatarFallback className="text-xl">RS</AvatarFallback>
              </Avatar>
              <Button variant="outline" className="gap-2">
                <Camera className="h-4 w-4" />
                Upload Picture
              </Button>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" defaultValue="Rahat Khan" className="bg-background/50 border-border/60 focus:border-primary/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" defaultValue="rahat@example.com" className="bg-background/50 border-border/60 focus:border-primary/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" defaultValue="+1 (555) 123-4567" className="bg-background/50 border-border/60 focus:border-primary/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="business">Business Name</Label>
                <Input id="business" defaultValue="Rahat's Shop" className="bg-background/50 border-border/60 focus:border-primary/50" />
              </div>
            </div>

            <Button onClick={handleSaveProfile} className="w-full">
              Save Changes
            </Button>
          </div>
        );

      case "integrations":
        return (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-2">Integrations</h2>
              <p className="text-muted-foreground">Connect your social media accounts and messaging platforms.</p>
            </div>

            <div className="space-y-4">
              {integrations.map((integration) => (
                <Card key={integration.name} className="shadow-sm border-border/40">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <integration.icon className={`h-6 w-6 ${integration.color}`} />
                        <div>
                          <h3 className="font-medium text-foreground">{integration.name}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            {integration.connected ? (
                              <>
                                <Check className="h-4 w-4 text-success" />
                                <span className="text-sm text-success">Connected</span>
                              </>
                            ) : (
                              <>
                                <X className="h-4 w-4 text-destructive" />
                                <span className="text-sm text-destructive">Not Connected</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {integration.connected ? (
                          <Button variant="outline" className="border-destructive text-destructive hover:bg-destructive/10">
                            Disconnect
                          </Button>
                        ) : (
                          <Button className="bg-primary hover:bg-primary/90">
                            Connect Account
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case "notifications":
        return (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-2">Notification Settings</h2>
              <p className="text-muted-foreground">Control how and when you receive notifications.</p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between py-4">
                <div>
                  <h3 className="font-medium text-foreground">New Message Alerts</h3>
                  <p className="text-sm text-muted-foreground">Get notified when customers send messages</p>
                </div>
                <Switch 
                  checked={notifications.newMessages}
                  onCheckedChange={(checked) => setNotifications({...notifications, newMessages: checked})}
                />
              </div>
              <Separator />

              <div className="flex items-center justify-between py-4">
                <div>
                  <h3 className="font-medium text-foreground">New Order Alerts</h3>
                  <p className="text-sm text-muted-foreground">Get notified when new orders are placed</p>
                </div>
                <Switch 
                  checked={notifications.newOrders}
                  onCheckedChange={(checked) => setNotifications({...notifications, newOrders: checked})}
                />
              </div>
              <Separator />

              <div className="flex items-center justify-between py-4">
                <div>
                  <h3 className="font-medium text-foreground">Payment Reminder Alerts</h3>
                  <p className="text-sm text-muted-foreground">Get notified about payment reminders</p>
                </div>
                <Switch 
                  checked={notifications.paymentReminders}
                  onCheckedChange={(checked) => setNotifications({...notifications, paymentReminders: checked})}
                />
              </div>
            </div>

            <Button onClick={handleSaveNotifications} className="w-full">
              Save Notification Settings
            </Button>
          </div>
        );

      case "billing":
        return (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-2">Billing & Plan</h2>
              <p className="text-muted-foreground">Manage your subscription and billing information.</p>
            </div>

            {/* Current Plan */}
            <Card className="shadow-sm border-border/40">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Crown className="h-5 w-5 text-warning" />
                  Current Plan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">Starter Plan</h3>
                    <p className="text-muted-foreground">$29.99/month • Billed monthly</p>
                  </div>
                  <Button className="bg-primary hover:bg-primary/90">
                    Upgrade Plan
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Billing History */}
            <Card className="shadow-sm border-border/40">
              <CardHeader>
                <CardTitle>Billing History</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-border/40">
                      <TableHead>Date</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {billingHistory.map((bill, index) => (
                      <TableRow key={index} className="border-border/30">
                        <TableCell>{bill.date}</TableCell>
                        <TableCell className="font-semibold">{bill.amount}</TableCell>
                        <TableCell>
                          <Badge className="bg-success/10 text-success border-success/20">
                            {bill.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        );

      case "security":
        return (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-2">Security Settings</h2>
              <p className="text-muted-foreground">Manage your account security and password.</p>
            </div>

            {/* Change Password */}
            <Card className="shadow-sm border-border/40">
              <CardHeader>
                <CardTitle>Change Password</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="current-password">Current Password</Label>
                  <Input id="current-password" type="password" className="bg-background/50 border-border/60 focus:border-primary/50" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new-password">New Password</Label>
                  <Input id="new-password" type="password" className="bg-background/50 border-border/60 focus:border-primary/50" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm New Password</Label>
                  <Input id="confirm-password" type="password" className="bg-background/50 border-border/60 focus:border-primary/50" />
                </div>
                <Button onClick={handleSavePassword} className="w-full">
                  Save Password
                </Button>
              </CardContent>
            </Card>

            {/* Two-Factor Authentication */}
            <Card className="shadow-sm border-border/40">
              <CardHeader>
                <CardTitle>Two-Factor Authentication</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-foreground">Enable 2FA</h3>
                    <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
                  </div>
                  <Switch 
                    checked={twoFactorEnabled}
                    onCheckedChange={setTwoFactorEnabled}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            ⚙️ Settings
          </h1>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar */}
          <Card className="lg:col-span-1 shadow-elegant border-border/40 h-fit">
            <CardContent className="p-0">
              <nav className="space-y-1 p-4">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 text-left rounded-lg transition-colors ${
                      activeTab === item.id
                        ? "bg-primary/10 text-primary border border-primary/20"
                        : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </button>
                ))}
              </nav>
            </CardContent>
          </Card>

          {/* Right Content Area */}
          <Card className="lg:col-span-3 shadow-elegant border-border/40">
            <CardContent className="p-6">
              {renderTabContent()}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}