import { useState } from "react"
import { Bell, DollarSign, CheckCircle, XCircle, Search, Calendar, Clock, Phone, Send, Settings, AlertTriangle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { useToast } from "@/hooks/use-toast"
import { z } from "zod"

// Validation schema
const reminderSchema = z.object({
  searchQuery: z.string().max(100, "Search query too long"),
  dateFilter: z.enum(["today", "7days", "30days"]),
  frequency: z.enum(["24h", "48h", "weekly"])
})

// Mock data
const statsData = [
  {
    title: "Total Pending Payments",
    value: "₹2,45,000",
    count: 23,
    icon: DollarSign,
    className: "bg-yellow-100 text-yellow-800 border-yellow-200"
  },
  {
    title: "Reminders Sent",
    value: "47",
    count: 47,
    icon: Bell,
    className: "bg-blue-100 text-blue-800 border-blue-200"
  },
  {
    title: "Successful Payments",
    value: "₹1,85,000",
    count: 18,
    icon: CheckCircle,
    className: "bg-green-100 text-green-800 border-green-200"
  },
  {
    title: "Failed Payments",
    value: "5",
    count: 5,
    icon: XCircle,
    className: "bg-red-100 text-red-800 border-red-200"
  }
]

const pendingPayments = [
  {
    id: "ORD-2024-001",
    customerName: "Rajesh Kumar",
    phone: "+91 98765 43210",
    amount: "₹15,000",
    dueDate: "2024-12-20",
    lastReminder: "Dec 18, 2024 10:30 AM",
    status: "overdue",
    selected: false
  },
  {
    id: "ORD-2024-002",
    customerName: "Priya Sharma",
    phone: "+91 87654 32109",
    amount: "₹8,500",
    dueDate: "2024-12-25",
    lastReminder: "Dec 19, 2024 2:15 PM",
    status: "pending",
    selected: false
  },
  {
    id: "ORD-2024-003",
    customerName: "Amit Singh",
    phone: "+91 76543 21098",
    amount: "₹22,000",
    dueDate: "2024-12-22",
    lastReminder: "Never",
    status: "pending",
    selected: false
  },
  {
    id: "ORD-2024-004",
    customerName: "Sneha Patel",
    phone: "+91 65432 10987",
    amount: "₹12,750",
    dueDate: "2024-12-18",
    lastReminder: "Dec 17, 2024 4:45 PM",
    status: "overdue",
    selected: false
  },
  {
    id: "ORD-2024-005",
    customerName: "Vikram Gupta",
    phone: "+91 54321 09876",
    amount: "₹9,200",
    dueDate: "2024-12-28",
    lastReminder: "Dec 19, 2024 11:20 AM",
    status: "pending",
    selected: false
  }
]

export default function PaymentReminders() {
  const [searchQuery, setSearchQuery] = useState("")
  const [dateFilter, setDateFilter] = useState("30days")
  const [selectedPayments, setSelectedPayments] = useState<string[]>([])
  const [allSelected, setAllSelected] = useState(false)
  const [autoReminder, setAutoReminder] = useState(true)
  const [reminderFrequency, setReminderFrequency] = useState("24h")
  const { toast } = useToast()

  const handleSelectAll = (checked: boolean) => {
    setAllSelected(checked)
    if (checked) {
      setSelectedPayments(pendingPayments.map(payment => payment.id))
    } else {
      setSelectedPayments([])
    }
  }

  const handleSelectPayment = (paymentId: string, checked: boolean) => {
    if (checked) {
      setSelectedPayments(prev => [...prev, paymentId])
    } else {
      setSelectedPayments(prev => prev.filter(id => id !== paymentId))
      setAllSelected(false)
    }
  }

  const handleSendReminder = (orderId?: string) => {
    try {
      // Validate inputs
      reminderSchema.parse({
        searchQuery,
        dateFilter,
        frequency: reminderFrequency
      })

      const target = orderId ? "individual customer" : `${selectedPayments.length} customers`
      
      toast({
        title: "Reminder sent successfully ✅",
        description: `Payment reminder sent to ${target}`,
      })

      // Clear selections after sending
      if (!orderId) {
        setSelectedPayments([])
        setAllSelected(false)
      }
    } catch (error) {
      toast({
        title: "Failed to send reminder ❌",
        description: "Please check your inputs and try again",
        variant: "destructive"
      })
    }
  }

  const handleMarkAsPaid = (orderId: string) => {
    toast({
      title: "Payment marked as paid ✅",
      description: `Order ${orderId} has been marked as paid`,
    })
  }

  const handleSaveSettings = () => {
    try {
      reminderSchema.parse({
        searchQuery: "",
        dateFilter,
        frequency: reminderFrequency
      })

      toast({
        title: "Settings saved successfully",
        description: "Auto-reminder settings have been updated",
      })
    } catch (error) {
      toast({
        title: "Failed to save settings",
        description: "Please check your settings and try again",
        variant: "destructive"
      })
    }
  }

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { 
        variant: "secondary" as const, 
        className: "bg-yellow-100 text-yellow-700 hover:bg-yellow-100" 
      },
      overdue: { 
        variant: "destructive" as const, 
        className: "bg-red-100 text-red-700 hover:bg-red-100" 
      },
      paid: { 
        variant: "default" as const, 
        className: "bg-green-100 text-green-700 hover:bg-green-100" 
      }
    }
    
    return statusConfig[status as keyof typeof statusConfig] || statusConfig.pending
  }

  const filteredPayments = pendingPayments.filter(payment => {
    const matchesSearch = payment.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         payment.phone.includes(searchQuery) ||
                         payment.id.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSearch
  })

  const overdueCount = pendingPayments.filter(p => p.status === "overdue").length

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      <div className="container mx-auto px-6 py-8 max-w-7xl">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            💡 Payment Reminders
          </h1>
          <p className="text-muted-foreground text-lg">
            Manage and automate payment reminders for your customers
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statsData.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="rounded-2xl shadow-md hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-xl ${stat.className}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Reminder Actions */}
        <Card className="rounded-2xl shadow-md mb-8">
          <CardHeader>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <CardTitle className="text-xl">Reminder Actions</CardTitle>
                <CardDescription>Send reminders and manage payment follow-ups</CardDescription>
              </div>
              
              {overdueCount > 0 && (
                <Badge variant="destructive" className="w-fit">
                  <AlertTriangle className="h-4 w-4 mr-1" />
                  {overdueCount} customers overdue payment
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col lg:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, phone, or order ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value.slice(0, 100))}
                  className="pl-10 rounded-xl"
                />
              </div>
              
              <Select value={dateFilter} onValueChange={setDateFilter}>
                <SelectTrigger className="w-full lg:w-48 rounded-xl">
                  <Calendar className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="7days">Last 7 days</SelectItem>
                  <SelectItem value="30days">Last 30 days</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={() => handleSendReminder()}
                disabled={selectedPayments.length === 0}
                className="bg-primary hover:bg-primary-dark rounded-xl"
              >
                <Send className="h-4 w-4 mr-2" />
                Send Reminder ({selectedPayments.length})
              </Button>
              
              <Button variant="outline" className="rounded-xl">
                <Settings className="h-4 w-4 mr-2" />
                Auto-Remind Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Pending Payments Table */}
        <Card className="rounded-2xl shadow-md mb-8">
          <CardHeader>
            <CardTitle className="text-xl">Pending Payments</CardTitle>
            <CardDescription>
              Showing {filteredPayments.length} of {pendingPayments.length} pending payments
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">
                      <Checkbox
                        checked={allSelected}
                        onCheckedChange={handleSelectAll}
                      />
                    </TableHead>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Customer Name</TableHead>
                    <TableHead>Phone Number</TableHead>
                    <TableHead>Amount Due</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Last Reminder</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPayments.map((payment) => {
                    const statusConfig = getStatusBadge(payment.status)
                    const isSelected = selectedPayments.includes(payment.id)
                    
                    return (
                      <TableRow key={payment.id} className="hover:bg-muted/50">
                        <TableCell>
                          <Checkbox
                            checked={isSelected}
                            onCheckedChange={(checked) => handleSelectPayment(payment.id, checked as boolean)}
                          />
                        </TableCell>
                        <TableCell className="font-mono text-sm">{payment.id}</TableCell>
                        <TableCell className="font-medium">{payment.customerName}</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                            {payment.phone}
                          </div>
                        </TableCell>
                        <TableCell className="font-semibold">{payment.amount}</TableCell>
                        <TableCell>{payment.dueDate}</TableCell>
                        <TableCell>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Clock className="h-4 w-4 mr-1" />
                            {payment.lastReminder}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={statusConfig.variant} className={statusConfig.className}>
                            {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleSendReminder(payment.id)}
                              className="rounded-lg"
                            >
                              <Bell className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleMarkAsPaid(payment.id)}
                              className="rounded-lg text-green-600 hover:text-green-700 hover:bg-green-50"
                            >
                              <CheckCircle className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Automation Settings */}
        <Card className="rounded-2xl shadow-md">
          <CardHeader>
            <CardTitle className="text-xl">Automation Settings</CardTitle>
            <CardDescription>Configure automatic payment reminders</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-foreground">Enable Auto-Reminder</h4>
                  <p className="text-sm text-muted-foreground">
                    Automatically send payment reminders to overdue customers
                  </p>
                </div>
                <Switch
                  checked={autoReminder}
                  onCheckedChange={setAutoReminder}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Reminder Frequency
                  </label>
                  <Select value={reminderFrequency} onValueChange={setReminderFrequency}>
                    <SelectTrigger className="rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="24h">Every 24 hours</SelectItem>
                      <SelectItem value="48h">Every 48 hours</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button 
                onClick={handleSaveSettings}
                className="bg-primary hover:bg-primary-dark rounded-xl"
              >
                Save Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}