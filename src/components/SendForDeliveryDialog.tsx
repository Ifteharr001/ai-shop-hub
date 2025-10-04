import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Truck, CheckCircle2 } from "lucide-react";

interface SendForDeliveryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  orderId: string;
}

export function SendForDeliveryDialog({ open, onOpenChange, orderId }: SendForDeliveryDialogProps) {
  const { toast } = useToast();
  const [selectedCourier, setSelectedCourier] = useState<string>("");
  const [customerName, setCustomerName] = useState("রহিম আহমেদ");
  const [customerPhone, setCustomerPhone] = useState("+880 1712-345678");
  const [deliveryAddress, setDeliveryAddress] = useState("");

  // Mock available couriers (would come from database in real app)
  const availableCouriers = [
    { value: "steadfast", label: "🚚 Steadfast" },
    { value: "pathao", label: "🏍️ Pathao" },
    { value: "redx", label: "📦 RedX" },
  ];

  const handleSendForDelivery = () => {
    if (!selectedCourier || !deliveryAddress) {
      toast({
        title: "Missing Information",
        description: "Please select a courier and enter delivery address.",
        variant: "destructive",
      });
      return;
    }

    // Here you would call the API to create delivery
    toast({
      title: "Order Sent for Delivery!",
      description: `Order ${orderId} has been sent to ${availableCouriers.find(c => c.value === selectedCourier)?.label}`,
    });

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Truck className="h-5 w-5 text-primary" />
            Send Order for Delivery
          </DialogTitle>
          <DialogDescription>
            Select a courier service and confirm pickup details for Order #{orderId}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="courier">Select Courier *</Label>
            <Select value={selectedCourier} onValueChange={setSelectedCourier}>
              <SelectTrigger id="courier">
                <SelectValue placeholder="Choose a courier service" />
              </SelectTrigger>
              <SelectContent>
                {availableCouriers.map(courier => (
                  <SelectItem key={courier.value} value={courier.value}>
                    {courier.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="customer-name">Customer Name</Label>
            <Input
              id="customer-name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="customer-phone">Customer Phone</Label>
            <Input
              id="customer-phone"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="delivery-address">Delivery Address *</Label>
            <Textarea
              id="delivery-address"
              placeholder="Enter full delivery address"
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              rows={3}
            />
          </div>

          <div className="rounded-lg bg-muted p-4 space-y-2">
            <h4 className="font-medium text-sm text-foreground">Order Summary</h4>
            <div className="text-sm text-muted-foreground space-y-1">
              <p>Order ID: {orderId}</p>
              <p>Total Items: 3</p>
              <p>Total Amount: ৳3,260</p>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSendForDelivery}>
            <CheckCircle2 className="h-4 w-4 mr-2" />
            Confirm & Send
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
