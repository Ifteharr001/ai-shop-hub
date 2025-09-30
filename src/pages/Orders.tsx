import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { 
  Search, 
  Eye, 
  Calendar,
  Download,
  Package,
  Clock,
  Truck,
  CheckCircle2,
  XCircle,
  DollarSign,
  FileText,
  MessageSquare,
  Phone,
  MapPin,
  CreditCard,
  PackageCheck,
  PackageX,
  AlertCircle,
  Mail
} from "lucide-react";

interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  products: { name: string; quantity: number; price: number; image: string }[];
  totalAmount: number;
  paymentStatus: "paid" | "pending" | "failed";
  paymentMethod: string;
  transactionId?: string;
  orderStatus: "new" | "processing" | "shipped" | "delivered" | "cancelled";
  date: string;
  timeline: { status: string; date: string; time: string }[];
}

// Mock data for orders
const mockOrders: Order[] = [
  {
    id: "#ORD-001",
    customerName: "John Smith",
    customerPhone: "+1 (555) 123-4567",
    customerAddress: "123 Main St, New York, NY 10001",
    products: [
      { name: "Product A", quantity: 2, price: 45.00, image: "/placeholder.svg" },
      { name: "Product B", quantity: 1, price: 35.50, image: "/placeholder.svg" }
    ],
    totalAmount: 125.50,
    paymentStatus: "paid",
    paymentMethod: "Credit Card",
    transactionId: "TXN123456789",
    orderStatus: "new",
    date: "2024-01-15",
    timeline: [
      { status: "Order Placed", date: "2024-01-15", time: "10:30 AM" }
    ]
  },
  {
    id: "#ORD-002",
    customerName: "Sarah Johnson",
    customerPhone: "+1 (555) 987-6543",
    customerAddress: "456 Oak Ave, Los Angeles, CA 90001",
    products: [
      { name: "Product C", quantity: 1, price: 89.99, image: "/placeholder.svg" }
    ],
    totalAmount: 89.99,
    paymentStatus: "pending",
    paymentMethod: "Cash on Delivery",
    orderStatus: "processing",
    date: "2024-01-14",
    timeline: [
      { status: "Order Placed", date: "2024-01-14", time: "02:15 PM" },
      { status: "Processing", date: "2024-01-14", time: "03:30 PM" }
    ]
  },
  {
    id: "#ORD-003",
    customerName: "Mike Davis",
    customerPhone: "+1 (555) 456-7890",
    customerAddress: "789 Pine Rd, Chicago, IL 60601",
    products: [
      { name: "Product D", quantity: 3, price: 81.67, image: "/placeholder.svg" }
    ],
    totalAmount: 245.00,
    paymentStatus: "paid",
    paymentMethod: "PayPal",
    transactionId: "PP987654321",
    orderStatus: "shipped",
    date: "2024-01-13",
    timeline: [
      { status: "Order Placed", date: "2024-01-13", time: "09:00 AM" },
      { status: "Processing", date: "2024-01-13", time: "11:45 AM" },
      { status: "Shipped", date: "2024-01-13", time: "04:20 PM" }
    ]
  },
  {
    id: "#ORD-004",
    customerName: "Emily Brown",
    customerPhone: "+1 (555) 321-0987",
    customerAddress: "321 Elm St, Houston, TX 77001",
    products: [
      { name: "Product E", quantity: 1, price: 67.25, image: "/placeholder.svg" }
    ],
    totalAmount: 67.25,
    paymentStatus: "paid",
    paymentMethod: "Debit Card",
    transactionId: "TXN555444333",
    orderStatus: "delivered",
    date: "2024-01-12",
    timeline: [
      { status: "Order Placed", date: "2024-01-12", time: "08:15 AM" },
      { status: "Processing", date: "2024-01-12", time: "10:30 AM" },
      { status: "Shipped", date: "2024-01-12", time: "02:45 PM" },
      { status: "Delivered", date: "2024-01-13", time: "11:20 AM" }
    ]
  },
  {
    id: "#ORD-005",
    customerName: "David Wilson",
    customerPhone: "+1 (555) 654-3210",
    customerAddress: "654 Maple Dr, Phoenix, AZ 85001",
    products: [
      { name: "Product F", quantity: 2, price: 78.38, image: "/placeholder.svg" }
    ],
    totalAmount: 156.75,
    paymentStatus: "failed",
    paymentMethod: "Credit Card",
    orderStatus: "cancelled",
    date: "2024-01-11",
    timeline: [
      { status: "Order Placed", date: "2024-01-11", time: "03:45 PM" },
      { status: "Payment Failed", date: "2024-01-11", time: "03:50 PM" },
      { status: "Cancelled", date: "2024-01-11", time: "04:00 PM" }
    ]
  },
];

const getPaymentStatusVariant = (status: string) => {
  switch (status) {
    case "paid":
      return "bg-emerald-500/10 text-emerald-600 border-emerald-500/20";
    case "pending":
      return "bg-orange-500/10 text-orange-600 border-orange-500/20";
    case "failed":
      return "bg-red-500/10 text-red-600 border-red-500/20";
    default:
      return "bg-muted/10 text-muted-foreground border-muted/20";
  }
};

const getOrderStatusVariant = (status: string) => {
  switch (status) {
    case "new":
      return "bg-blue-500/10 text-blue-600 border-blue-500/20";
    case "processing":
      return "bg-purple-500/10 text-purple-600 border-purple-500/20";
    case "shipped":
      return "bg-indigo-500/10 text-indigo-600 border-indigo-500/20";
    case "delivered":
      return "bg-emerald-500/10 text-emerald-600 border-emerald-500/20";
    case "cancelled":
      return "bg-red-500/10 text-red-600 border-red-500/20";
    default:
      return "bg-muted/10 text-muted-foreground border-muted/20";
  }
};

export default function Orders() {
  const { toast } = useToast();
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedOrders(mockOrders.map(order => order.id));
    } else {
      setSelectedOrders([]);
    }
  };

  const handleSelectOrder = (orderId: string, checked: boolean) => {
    if (checked) {
      setSelectedOrders([...selectedOrders, orderId]);
    } else {
      setSelectedOrders(selectedOrders.filter(id => id !== orderId));
    }
  };

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
    setIsDetailsOpen(true);
  };

  const handleUpdateStatus = (newStatus: Order["orderStatus"]) => {
    if (selectedOrder) {
      toast({
        title: "✅ Status Updated",
        description: `Order ${selectedOrder.id} marked as ${newStatus}`,
      });
      setIsDetailsOpen(false);
    }
  };

  const handleBulkStatusUpdate = (status: string) => {
    toast({
      title: "✅ Bulk Update Successful",
      description: `${selectedOrders.length} order(s) updated to ${status}`,
    });
    setSelectedOrders([]);
  };

  const handleExportOrders = () => {
    toast({
      title: "📥 Export Started",
      description: "Your orders are being exported...",
    });
  };

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = 
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerPhone.includes(searchQuery);
    
    const matchesStatus = statusFilter === "all" || order.orderStatus === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const stats = {
    pending: mockOrders.filter(o => o.orderStatus === "new").length,
    processing: mockOrders.filter(o => o.orderStatus === "processing").length,
    shipped: mockOrders.filter(o => o.orderStatus === "shipped").length,
    delivered: mockOrders.filter(o => o.orderStatus === "delivered").length,
    cancelled: mockOrders.filter(o => o.orderStatus === "cancelled").length,
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Process Orders</h1>
          <p className="text-muted-foreground">Manage and fulfill your customer orders easily.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-5">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
              <Clock className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pending}</div>
              <p className="text-xs text-muted-foreground">New orders</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Processing</CardTitle>
              <Package className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.processing}</div>
              <p className="text-xs text-muted-foreground">Being prepared</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Shipped</CardTitle>
              <Truck className="h-4 w-4 text-indigo-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.shipped}</div>
              <p className="text-xs text-muted-foreground">In transit</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Delivered</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.delivered}</div>
              <p className="text-xs text-muted-foreground">Completed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Cancelled</CardTitle>
              <XCircle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.cancelled}</div>
              <p className="text-xs text-muted-foreground">Not fulfilled</p>
            </CardContent>
          </Card>
        </div>

        {/* Search & Filter */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by Order ID, Customer Name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full lg:w-48">
                  <SelectValue placeholder="Order Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Orders</SelectItem>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="shipped">Shipped</SelectItem>
                  <SelectItem value="delivered">Delivered</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline" className="w-full lg:w-auto">
                <Calendar className="h-4 w-4 mr-2" />
                Date Range
              </Button>

              <Button variant="outline" onClick={handleExportOrders} className="w-full lg:w-auto">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Bulk Actions */}
        {selectedOrders.length > 0 && (
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <span className="text-sm font-medium">
                  {selectedOrders.length} order(s) selected
                </span>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" onClick={() => handleBulkStatusUpdate("processing")}>
                    <Package className="h-4 w-4 mr-2" />
                    Mark Processing
                  </Button>
                  <Button size="sm" onClick={() => handleBulkStatusUpdate("shipped")}>
                    <Truck className="h-4 w-4 mr-2" />
                    Mark Shipped
                  </Button>
                  <Button size="sm" onClick={() => handleBulkStatusUpdate("delivered")}>
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Mark Delivered
                  </Button>
                  <Button size="sm" variant="outline" onClick={handleExportOrders}>
                    <Download className="h-4 w-4 mr-2" />
                    Export Selected
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Orders Table */}
        <Card>
          <CardHeader>
            <CardTitle>Order List</CardTitle>
            <CardDescription>
              Showing {filteredOrders.length} of {mockOrders.length} orders
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">
                      <Checkbox
                        checked={selectedOrders.length === mockOrders.length}
                        onCheckedChange={handleSelectAll}
                      />
                    </TableHead>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Customer Name</TableHead>
                    <TableHead>Product(s)</TableHead>
                    <TableHead>Total Amount</TableHead>
                    <TableHead>Payment Status</TableHead>
                    <TableHead>Order Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell>
                        <Checkbox
                          checked={selectedOrders.includes(order.id)}
                          onCheckedChange={(checked) => handleSelectOrder(order.id, checked as boolean)}
                        />
                      </TableCell>
                      <TableCell className="font-mono text-sm font-medium">
                        {order.id}
                      </TableCell>
                      <TableCell className="font-medium">{order.customerName}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {order.products.length} item(s)
                        </div>
                      </TableCell>
                      <TableCell className="font-semibold">
                        ${order.totalAmount.toFixed(2)}
                      </TableCell>
                      <TableCell>
                        <Badge className={`${getPaymentStatusVariant(order.paymentStatus)} border capitalize`}>
                          {order.paymentStatus}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={`${getOrderStatusVariant(order.orderStatus)} border capitalize`}>
                          {order.orderStatus}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{order.date}</TableCell>
                      <TableCell>
                        <div className="flex justify-end">
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={() => handleViewOrder(order)}
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Order Details Modal */}
        <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            {selectedOrder && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl">Order Details - {selectedOrder.id}</DialogTitle>
                  <DialogDescription>
                    Placed on {selectedOrder.date}
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                  {/* Customer Info */}
                  <div>
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      Customer Information
                    </h3>
                    <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                      <p><strong>Name:</strong> {selectedOrder.customerName}</p>
                      <p><strong>Phone:</strong> {selectedOrder.customerPhone}</p>
                      <p className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                        <span><strong>Address:</strong> {selectedOrder.customerAddress}</span>
                      </p>
                    </div>
                  </div>

                  <Separator />

                  {/* Product Details */}
                  <div>
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <Package className="h-4 w-4" />
                      Product Details
                    </h3>
                    <div className="space-y-3">
                      {selectedOrder.products.map((product, index) => (
                        <div key={index} className="flex items-center gap-4 bg-muted/50 rounded-lg p-4">
                          <img 
                            src={product.image} 
                            alt={product.name}
                            className="h-16 w-16 rounded object-cover"
                          />
                          <div className="flex-1">
                            <p className="font-medium">{product.name}</p>
                            <p className="text-sm text-muted-foreground">
                              Quantity: {product.quantity} × ${product.price.toFixed(2)}
                            </p>
                          </div>
                          <p className="font-semibold">
                            ${(product.quantity * product.price).toFixed(2)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Payment Info */}
                  <div>
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <CreditCard className="h-4 w-4" />
                      Payment Information
                    </h3>
                    <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                      <div className="flex justify-between">
                        <span>Payment Method:</span>
                        <span className="font-medium">{selectedOrder.paymentMethod}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Payment Status:</span>
                        <Badge className={`${getPaymentStatusVariant(selectedOrder.paymentStatus)} border capitalize`}>
                          {selectedOrder.paymentStatus}
                        </Badge>
                      </div>
                      {selectedOrder.transactionId && (
                        <div className="flex justify-between">
                          <span>Transaction ID:</span>
                          <span className="font-mono text-sm">{selectedOrder.transactionId}</span>
                        </div>
                      )}
                      <Separator className="my-2" />
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total Amount:</span>
                        <span>${selectedOrder.totalAmount.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Order Timeline */}
                  <div>
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Order Timeline
                    </h3>
                    <div className="space-y-4">
                      {selectedOrder.timeline.map((event, index) => (
                        <div key={index} className="flex gap-4">
                          <div className="flex flex-col items-center">
                            <div className="rounded-full bg-primary h-3 w-3" />
                            {index < selectedOrder.timeline.length - 1 && (
                              <div className="w-0.5 h-full bg-border min-h-8" />
                            )}
                          </div>
                          <div className="flex-1 pb-4">
                            <p className="font-medium">{event.status}</p>
                            <p className="text-sm text-muted-foreground">
                              {event.date} at {event.time}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    <h3 className="font-semibold">Quick Actions</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <Button 
                        variant="outline" 
                        onClick={() => handleUpdateStatus("processing")}
                        disabled={selectedOrder.orderStatus !== "new"}
                      >
                        <PackageCheck className="h-4 w-4 mr-2" />
                        Mark Processing
                      </Button>
                      <Button 
                        variant="outline" 
                        onClick={() => handleUpdateStatus("shipped")}
                        disabled={selectedOrder.orderStatus === "shipped" || selectedOrder.orderStatus === "delivered"}
                      >
                        <Truck className="h-4 w-4 mr-2" />
                        Mark Shipped
                      </Button>
                      <Button 
                        variant="outline" 
                        onClick={() => handleUpdateStatus("delivered")}
                        disabled={selectedOrder.orderStatus === "delivered"}
                      >
                        <CheckCircle2 className="h-4 w-4 mr-2" />
                        Mark Delivered
                      </Button>
                      <Button 
                        variant="outline" 
                        onClick={() => handleUpdateStatus("cancelled")}
                        className="text-red-600 hover:text-red-700"
                        disabled={selectedOrder.orderStatus === "cancelled" || selectedOrder.orderStatus === "delivered"}
                      >
                        <PackageX className="h-4 w-4 mr-2" />
                        Cancel Order
                      </Button>
                      <Button variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        Send Invoice
                      </Button>
                      <Button variant="outline">
                        <Mail className="h-4 w-4 mr-2" />
                        Send Receipt
                      </Button>
                      <Button variant="outline">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        WhatsApp
                      </Button>
                      <Button variant="outline">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Messenger
                      </Button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
