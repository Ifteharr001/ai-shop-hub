import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { 
  Truck, 
  Settings as SettingsIcon, 
  Link as LinkIcon, 
  Unlink, 
  Plus,
  TrendingUp,
  Clock,
  CheckCircle2,
  Package
} from "lucide-react";

type CourierService = "steadfast" | "pathao" | "redx" | "ecourier" | "custom";

interface CourierConnection {
  service: CourierService;
  name: string;
  logo: string;
  isConnected: boolean;
}

export default function DeliveryIntegration() {
  const { toast } = useToast();
  const [connectModalOpen, setConnectModalOpen] = useState(false);
  const [selectedCourier, setSelectedCourier] = useState<CourierService | null>(null);
  const [defaultCourier, setDefaultCourier] = useState<CourierService>("steadfast");
  const [autoSendEnabled, setAutoSendEnabled] = useState(false);
  const [deliveryFeePaidBy, setDeliveryFeePaidBy] = useState<"customer" | "seller">("customer");
  
  const [formData, setFormData] = useState({
    apiKey: "",
    clientId: "",
    clientSecret: "",
    senderName: "",
    senderPhone: "",
    pickupAddress: ""
  });

  const [couriers, setCouriers] = useState<CourierConnection[]>([
    { service: "steadfast", name: "Steadfast", logo: "🚚", isConnected: false },
    { service: "pathao", name: "Pathao", logo: "🏍️", isConnected: false },
    { service: "redx", name: "RedX", logo: "📦", isConnected: false },
    { service: "ecourier", name: "eCourier", logo: "🚐", isConnected: false },
    { service: "custom", name: "Custom Courier", logo: "➕", isConnected: false }
  ]);

  const handleConnectClick = (service: CourierService) => {
    setSelectedCourier(service);
    setConnectModalOpen(true);
    setFormData({
      apiKey: "",
      clientId: "",
      clientSecret: "",
      senderName: "",
      senderPhone: "",
      pickupAddress: ""
    });
  };

  const handleDisconnect = (service: CourierService) => {
    setCouriers(couriers.map(c => 
      c.service === service ? { ...c, isConnected: false } : c
    ));
    toast({
      title: "Courier Disconnected",
      description: `${couriers.find(c => c.service === service)?.name} has been disconnected.`,
    });
  };

  const handleSaveConnection = () => {
    if (!selectedCourier) return;

    // Validate required fields
    if (!formData.apiKey || !formData.senderName || !formData.senderPhone || !formData.pickupAddress) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setCouriers(couriers.map(c => 
      c.service === selectedCourier ? { ...c, isConnected: true } : c
    ));

    toast({
      title: "Connection Successful!",
      description: `${couriers.find(c => c.service === selectedCourier)?.name} has been connected successfully.`,
    });

    setConnectModalOpen(false);
    setSelectedCourier(null);
  };

  const selectedCourierData = couriers.find(c => c.service === selectedCourier);

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Delivery Integration</h1>
          <p className="text-muted-foreground mt-1">
            Connect your preferred courier service to automate parcel delivery
          </p>
        </div>

        {/* Courier Connection Cards */}
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-4">Available Couriers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {couriers.map((courier) => (
              <Card key={courier.service} className="shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-4xl">{courier.logo}</div>
                      <div>
                        <CardTitle className="text-lg">{courier.name}</CardTitle>
                        <Badge 
                          variant={courier.isConnected ? "default" : "secondary"}
                          className={courier.isConnected ? "bg-success" : ""}
                        >
                          {courier.isConnected ? "Connected" : "Not Connected"}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  {courier.isConnected ? (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => handleConnectClick(courier.service)}
                      >
                        <SettingsIcon className="h-4 w-4 mr-1" />
                        Settings
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 text-destructive hover:text-destructive"
                        onClick={() => handleDisconnect(courier.service)}
                      >
                        <Unlink className="h-4 w-4 mr-1" />
                        Disconnect
                      </Button>
                    </div>
                  ) : (
                    <Button 
                      className="w-full"
                      onClick={() => handleConnectClick(courier.service)}
                    >
                      <LinkIcon className="h-4 w-4 mr-2" />
                      Connect Now
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Delivery Settings */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl">Delivery Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Default Courier */}
            <div className="space-y-2">
              <Label htmlFor="default-courier">Default Courier</Label>
              <Select value={defaultCourier} onValueChange={(value) => setDefaultCourier(value as CourierService)}>
                <SelectTrigger id="default-courier">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {couriers.filter(c => c.isConnected).map(courier => (
                    <SelectItem key={courier.service} value={courier.service}>
                      {courier.logo} {courier.name}
                    </SelectItem>
                  ))}
                  {couriers.filter(c => c.isConnected).length === 0 && (
                    <SelectItem value="none" disabled>No couriers connected</SelectItem>
                  )}
                </SelectContent>
              </Select>
            </div>

            {/* Auto Send Option */}
            <div className="flex items-center justify-between p-4 rounded-lg border border-border">
              <div className="space-y-0.5">
                <Label htmlFor="auto-send">Auto Send to Delivery</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically send confirmed orders for delivery
                </p>
              </div>
              <Switch
                id="auto-send"
                checked={autoSendEnabled}
                onCheckedChange={setAutoSendEnabled}
              />
            </div>

            {/* Delivery Fee Handling */}
            <div className="space-y-2">
              <Label>Delivery Fee Paid By</Label>
              <div className="flex gap-4">
                <Button
                  variant={deliveryFeePaidBy === "customer" ? "default" : "outline"}
                  onClick={() => setDeliveryFeePaidBy("customer")}
                  className="flex-1"
                >
                  Customer Pay
                </Button>
                <Button
                  variant={deliveryFeePaidBy === "seller" ? "default" : "outline"}
                  onClick={() => setDeliveryFeePaidBy("seller")}
                  className="flex-1"
                >
                  Seller Pay
                </Button>
              </div>
            </div>

            <Button className="w-full" onClick={() => {
              toast({
                title: "Settings Saved",
                description: "Your delivery settings have been updated successfully.",
              });
            }}>
              Save Settings
            </Button>
          </CardContent>
        </Card>

        {/* Delivery Analytics Widget */}
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-4">Delivery Analytics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="shadow-sm">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Parcels Sent</p>
                    <p className="text-3xl font-bold text-foreground mt-1">0</p>
                  </div>
                  <Package className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg. Delivery Time</p>
                    <p className="text-3xl font-bold text-foreground mt-1">0d</p>
                  </div>
                  <Clock className="h-8 w-8 text-warning" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Success Rate</p>
                    <p className="text-3xl font-bold text-foreground mt-1">0%</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-success" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Connect Courier Modal */}
        <Dialog open={connectModalOpen} onOpenChange={setConnectModalOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Connect {selectedCourierData?.name}</DialogTitle>
              <DialogDescription>
                Enter your API credentials and pickup information to connect your courier account.
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="api-key">API Key / Access Token *</Label>
                <Input
                  id="api-key"
                  type="password"
                  placeholder="Enter your API key"
                  value={formData.apiKey}
                  onChange={(e) => setFormData({ ...formData, apiKey: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="client-id">Client ID (Optional)</Label>
                  <Input
                    id="client-id"
                    placeholder="Client ID"
                    value={formData.clientId}
                    onChange={(e) => setFormData({ ...formData, clientId: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="client-secret">Client Secret (Optional)</Label>
                  <Input
                    id="client-secret"
                    type="password"
                    placeholder="Client Secret"
                    value={formData.clientSecret}
                    onChange={(e) => setFormData({ ...formData, clientSecret: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="sender-name">Sender Name *</Label>
                <Input
                  id="sender-name"
                  placeholder="Your business name"
                  value={formData.senderName}
                  onChange={(e) => setFormData({ ...formData, senderName: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sender-phone">Sender Phone *</Label>
                <Input
                  id="sender-phone"
                  placeholder="+880 1712-345678"
                  value={formData.senderPhone}
                  onChange={(e) => setFormData({ ...formData, senderPhone: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="pickup-address">Pickup Address *</Label>
                <Textarea
                  id="pickup-address"
                  placeholder="Enter your pickup address"
                  value={formData.pickupAddress}
                  onChange={(e) => setFormData({ ...formData, pickupAddress: e.target.value })}
                  rows={3}
                />
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setConnectModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveConnection}>
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Save & Connect
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
