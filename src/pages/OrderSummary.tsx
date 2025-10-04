import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { useNavigate } from "react-router-dom";
import { SendForDeliveryDialog } from "@/components/SendForDeliveryDialog";
import { 
  ArrowLeft, 
  MessageCircle, 
  Phone, 
  Mail, 
  MapPin, 
  CreditCard, 
  Truck,
  FileText,
  CheckCircle2,
  Send,
  Package
} from "lucide-react";

// Dummy data - will be replaced with real API data
const orderData = {
  orderId: "ORD-2024-001",
  date: "2024-03-15",
  status: "confirmed",
  customer: {
    name: "রহিম আহমেদ",
    handle: "@rahim.ahmed",
    platform: "messenger",
    avatar: "/placeholder.svg",
    phone: "+880 1712-345678",
    email: "rahim@example.com"
  },
  products: [
    {
      id: 1,
      image: "/placeholder.svg",
      name: "Premium Cotton T-Shirt",
      quantity: 2,
      pricePerItem: 850,
      total: 1700
    },
    {
      id: 2,
      image: "/placeholder.svg",
      name: "Casual Denim Jeans",
      quantity: 1,
      pricePerItem: 1500,
      total: 1500
    }
  ],
  shippingMethod: "Home Delivery",
  paymentMethod: "Cash on Delivery",
  timeline: [
    { step: "Message Received", timestamp: "2024-03-15 10:30 AM", completed: true },
    { step: "Form Sent", timestamp: "2024-03-15 10:45 AM", completed: true },
    { step: "Order Placed", timestamp: "2024-03-15 11:00 AM", completed: true },
    { step: "Order Confirmed", timestamp: "2024-03-15 02:30 PM", completed: true },
    { step: "Delivered", timestamp: "Pending", completed: false }
  ]
};

const statusColors = {
  pending: "bg-warning/10 text-warning",
  confirmed: "bg-success/10 text-success",
  delivered: "bg-primary/10 text-primary",
  cancelled: "bg-destructive/10 text-destructive"
};

const platformIcons = {
  messenger: MessageCircle,
  instagram: MessageCircle,
  whatsapp: MessageCircle
};

export default function OrderSummary() {
  const navigate = useNavigate();
  const [deliveryDialogOpen, setDeliveryDialogOpen] = useState(false);
  const subtotal = orderData.products.reduce((sum, product) => sum + product.total, 0);
  const PlatformIcon = platformIcons[orderData.customer.platform as keyof typeof platformIcons];

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate(-1)}
              className="hover:bg-accent"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Order Summary</h1>
              <p className="text-sm text-muted-foreground mt-1">Order ID: {orderData.orderId}</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => navigate("/conversations")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Conversations
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Customer Info Card */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl">Customer Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={orderData.customer.avatar} alt={orderData.customer.name} />
                    <AvatarFallback className="bg-primary/10 text-primary text-lg">
                      {orderData.customer.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-3">
                    <div>
                      <h3 className="font-semibold text-lg text-foreground">{orderData.customer.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <PlatformIcon className="h-4 w-4 text-primary" />
                        <span className="text-sm text-muted-foreground">{orderData.customer.handle}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Phone className="h-4 w-4" />
                        <span>{orderData.customer.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Mail className="h-4 w-4" />
                        <span>{orderData.customer.email}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Order Details Card */}
            <Card className="shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">Order Details</CardTitle>
                  <Badge className={statusColors[orderData.status as keyof typeof statusColors]}>
                    {orderData.status.charAt(0).toUpperCase() + orderData.status.slice(1)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Products List */}
                <div className="space-y-4">
                  {orderData.products.map((product) => (
                    <div key={product.id} className="flex gap-4 pb-4 border-b border-border last:border-0 last:pb-0">
                      <div className="h-20 w-20 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
                        <Package className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-foreground">{product.name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Quantity: {product.quantity} × ৳{product.pricePerItem}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-foreground">৳{product.total}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Separator />

                {/* Order Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Truck className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Shipping:</span>
                      <span className="font-medium text-foreground">{orderData.shippingMethod}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CreditCard className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Payment:</span>
                      <span className="font-medium text-foreground">{orderData.paymentMethod}</span>
                    </div>
                  </div>
                  <div className="space-y-2 md:text-right">
                    <div className="text-sm">
                      <span className="text-muted-foreground">Subtotal: </span>
                      <span className="font-medium text-foreground">৳{subtotal}</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-muted-foreground">Delivery Fee: </span>
                      <span className="font-medium text-foreground">৳60</span>
                    </div>
                    <div className="text-lg font-bold text-foreground pt-2 border-t border-border">
                      Total: ৳{subtotal + 60}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Order Timeline */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl">Order Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {orderData.timeline.map((item, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div
                          className={`h-8 w-8 rounded-full flex items-center justify-center ${
                            item.completed
                              ? "bg-success text-success-foreground"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {item.completed ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : (
                            <div className="h-2 w-2 rounded-full bg-current" />
                          )}
                        </div>
                        {index < orderData.timeline.length - 1 && (
                          <div
                            className={`w-0.5 h-12 ${
                              item.completed ? "bg-success/30" : "bg-muted"
                            }`}
                          />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <p className={`font-medium ${item.completed ? "text-foreground" : "text-muted-foreground"}`}>
                          {item.step}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">{item.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  className="w-full justify-start" 
                  onClick={() => setDeliveryDialogOpen(true)}
                >
                  <Truck className="h-4 w-4 mr-2" />
                  Send for Delivery
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  Send Invoice
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Mark as Delivered
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Send className="h-4 w-4 mr-2" />
                  Send Thank You Message
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Send for Delivery Dialog */}
        <SendForDeliveryDialog
          open={deliveryDialogOpen}
          onOpenChange={setDeliveryDialogOpen}
          orderId={orderData.orderId}
        />
      </div>
    </DashboardLayout>
  );
}
