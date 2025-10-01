import { DashboardLayout } from "@/components/DashboardLayout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Plus, Send, Copy, Edit, Trash2, FileText, CheckCircle, Clock, XCircle, Download, MessageCircle, Instagram, MessageSquare } from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

const formTemplates = [
  {
    id: 1,
    name: "Order Form",
    description: "Standard order form for products",
    fields: ["Customer Name", "Phone Number", "Address", "Product Selection", "Quantity", "Notes"],
    used: 245,
    filled: 198,
  },
  {
    id: 2,
    name: "Inquiry Form",
    description: "General inquiry and questions",
    fields: ["Customer Name", "Phone Number", "Email", "Inquiry Type", "Message"],
    used: 132,
    filled: 98,
  },
  {
    id: 3,
    name: "Pre-Order Form",
    description: "Form for pre-ordering products",
    fields: ["Customer Name", "Phone Number", "Product", "Expected Quantity", "Preferred Delivery Date"],
    used: 78,
    filled: 65,
  },
]

const sentFormsHistory = [
  {
    id: "F001",
    customer: "Sarah Johnson",
    phone: "+1234567890",
    formName: "Order Form",
    platform: "WhatsApp",
    sentDate: "2025-03-28",
    status: "Filled",
  },
  {
    id: "F002",
    customer: "Mike Chen",
    phone: "+1234567891",
    formName: "Inquiry Form",
    platform: "Messenger",
    sentDate: "2025-03-28",
    status: "Pending",
  },
  {
    id: "F003",
    customer: "Emma Davis",
    phone: "+1234567892",
    formName: "Pre-Order Form",
    platform: "Instagram",
    sentDate: "2025-03-27",
    status: "Filled",
  },
  {
    id: "F004",
    customer: "John Smith",
    phone: "+1234567893",
    formName: "Order Form",
    platform: "WhatsApp",
    sentDate: "2025-03-27",
    status: "Abandoned",
  },
]

const SendForm = () => {
  const { toast } = useToast()
  const [selectedTemplate, setSelectedTemplate] = useState(formTemplates[0])
  const [selectedPlatform, setSelectedPlatform] = useState("whatsapp")
  const [customerContact, setCustomerContact] = useState("")
  const [quickMessage, setQuickMessage] = useState("")
  const [isCreateFormOpen, setIsCreateFormOpen] = useState(false)

  const handleSendForm = () => {
    if (!customerContact) {
      toast({
        title: "Missing Information",
        description: "Please enter customer contact details.",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Form Sent Successfully",
      description: `${selectedTemplate.name} has been sent via ${selectedPlatform}.`,
    })
    setCustomerContact("")
    setQuickMessage("")
  }

  const handleExportResponses = () => {
    toast({
      title: "Export Started",
      description: "Form responses are being exported to CSV.",
    })
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Filled":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "Pending":
        return <Clock className="h-4 w-4 text-yellow-600" />
      case "Abandoned":
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      Filled: "default",
      Pending: "secondary",
      Abandoned: "destructive",
    }
    return <Badge variant={variants[status] || "outline"}>{status}</Badge>
  }

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "WhatsApp":
        return <MessageCircle className="h-4 w-4" />
      case "Messenger":
        return <MessageSquare className="h-4 w-4" />
      case "Instagram":
        return <Instagram className="h-4 w-4" />
      default:
        return <MessageCircle className="h-4 w-4" />
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Send Form</h1>
            <p className="text-muted-foreground">Quickly send product/order forms to customers.</p>
          </div>
          <Dialog open={isCreateFormOpen} onOpenChange={setIsCreateFormOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Create New Form
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Form Template</DialogTitle>
                <DialogDescription>Design a custom form template for your customers.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Form Name</Label>
                  <Input placeholder="e.g., Custom Order Form" />
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Input placeholder="Brief description of the form" />
                </div>
                <div className="space-y-2">
                  <Label>Form Fields</Label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Checkbox id="field1" defaultChecked />
                      <Label htmlFor="field1" className="cursor-pointer">Customer Name</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="field2" defaultChecked />
                      <Label htmlFor="field2" className="cursor-pointer">Phone Number</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="field3" defaultChecked />
                      <Label htmlFor="field3" className="cursor-pointer">Address</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="field4" />
                      <Label htmlFor="field4" className="cursor-pointer">Email</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="field5" />
                      <Label htmlFor="field5" className="cursor-pointer">Product Selection</Label>
                    </div>
                  </div>
                </div>
                <Button className="w-full">Create Form Template</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Analytics Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Forms Sent</CardTitle>
              <Send className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">455</div>
              <p className="text-xs text-muted-foreground">+12% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Forms Filled</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">361</div>
              <p className="text-xs text-muted-foreground">79.3% completion rate</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending</CardTitle>
              <Clock className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">68</div>
              <p className="text-xs text-muted-foreground">Awaiting response</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Abandoned</CardTitle>
              <XCircle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">26</div>
              <p className="text-xs text-muted-foreground">5.7% abandonment rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Form Templates (Left Side) */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Form Templates</CardTitle>
              <CardDescription>Select a form template to send</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[500px] pr-4">
                <div className="space-y-3">
                  {formTemplates.map((template) => (
                    <Card
                      key={template.id}
                      className={`cursor-pointer transition-all hover:shadow-md ${
                        selectedTemplate.id === template.id ? "border-primary ring-2 ring-primary" : ""
                      }`}
                      onClick={() => setSelectedTemplate(template)}
                    >
                      <CardHeader className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-base">{template.name}</CardTitle>
                            <CardDescription className="text-xs">{template.description}</CardDescription>
                          </div>
                          <FileText className="h-5 w-5 text-muted-foreground" />
                        </div>
                      </CardHeader>
                      <CardContent className="p-4 pt-0">
                        <div className="space-y-2">
                          <div className="flex gap-2 text-xs text-muted-foreground">
                            <span>{template.fields.length} fields</span>
                            <span>•</span>
                            <span>Used {template.used}x</span>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm" className="h-7 w-full">
                              <Copy className="mr-1 h-3 w-3" />
                              Duplicate
                            </Button>
                            <Button variant="ghost" size="sm" className="h-7 w-full">
                              <Edit className="mr-1 h-3 w-3" />
                              Edit
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Form Builder & Send Options (Center & Right) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Form Preview */}
            <Card>
              <CardHeader>
                <CardTitle>Form Preview</CardTitle>
                <CardDescription>Real-time preview of {selectedTemplate.name}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 rounded-lg border bg-muted/50 p-6">
                  <div className="space-y-2">
                    <h3 className="font-semibold text-lg">{selectedTemplate.name}</h3>
                    <p className="text-sm text-muted-foreground">{selectedTemplate.description}</p>
                  </div>
                  <Separator />
                  <div className="space-y-4">
                    {selectedTemplate.fields.map((field, index) => (
                      <div key={index} className="space-y-2">
                        <Label>{field}</Label>
                        {field.includes("Notes") || field.includes("Message") ? (
                          <Textarea placeholder={`Enter ${field.toLowerCase()}`} className="bg-background" />
                        ) : field.includes("Selection") || field.includes("Type") ? (
                          <Select>
                            <SelectTrigger className="bg-background">
                              <SelectValue placeholder={`Select ${field.toLowerCase()}`} />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="option1">Option 1</SelectItem>
                              <SelectItem value="option2">Option 2</SelectItem>
                              <SelectItem value="option3">Option 3</SelectItem>
                            </SelectContent>
                          </Select>
                        ) : (
                          <Input placeholder={`Enter ${field.toLowerCase()}`} className="bg-background" />
                        )}
                      </div>
                    ))}
                  </div>
                  <Button className="w-full" disabled>
                    Submit Form
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Send Options */}
            <Card>
              <CardHeader>
                <CardTitle>Send Options</CardTitle>
                <CardDescription>Choose platform and customer details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Select Platform</Label>
                  <div className="grid grid-cols-3 gap-2">
                    <Button
                      variant={selectedPlatform === "whatsapp" ? "default" : "outline"}
                      onClick={() => setSelectedPlatform("whatsapp")}
                      className="w-full"
                    >
                      <MessageCircle className="mr-2 h-4 w-4" />
                      WhatsApp
                    </Button>
                    <Button
                      variant={selectedPlatform === "messenger" ? "default" : "outline"}
                      onClick={() => setSelectedPlatform("messenger")}
                      className="w-full"
                    >
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Messenger
                    </Button>
                    <Button
                      variant={selectedPlatform === "instagram" ? "default" : "outline"}
                      onClick={() => setSelectedPlatform("instagram")}
                      className="w-full"
                    >
                      <Instagram className="mr-2 h-4 w-4" />
                      Instagram
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="customer-contact">
                    {selectedPlatform === "whatsapp" ? "Customer Phone Number" : "Customer ID / Username"}
                  </Label>
                  <Input
                    id="customer-contact"
                    placeholder={
                      selectedPlatform === "whatsapp"
                        ? "+1234567890"
                        : selectedPlatform === "messenger"
                        ? "Messenger ID or Username"
                        : "Instagram Username"
                    }
                    value={customerContact}
                    onChange={(e) => setCustomerContact(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quick-message">Quick Message (Optional)</Label>
                  <Textarea
                    id="quick-message"
                    placeholder="e.g., Please fill out this form to confirm your order."
                    rows={3}
                    value={quickMessage}
                    onChange={(e) => setQuickMessage(e.target.value)}
                  />
                </div>

                <Button className="w-full" onClick={handleSendForm}>
                  <Send className="mr-2 h-4 w-4" />
                  Send Form Now
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Sent Forms History */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Sent Forms History</CardTitle>
                <CardDescription>Track sent forms and their completion status</CardDescription>
              </div>
              <Button variant="outline" onClick={handleExportResponses}>
                <Download className="mr-2 h-4 w-4" />
                Export Responses
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b bg-muted/50">
                    <tr>
                      <th className="p-3 text-left text-sm font-medium">Form ID</th>
                      <th className="p-3 text-left text-sm font-medium">Customer</th>
                      <th className="p-3 text-left text-sm font-medium">Phone/Contact</th>
                      <th className="p-3 text-left text-sm font-medium">Form Name</th>
                      <th className="p-3 text-left text-sm font-medium">Platform</th>
                      <th className="p-3 text-left text-sm font-medium">Sent Date</th>
                      <th className="p-3 text-left text-sm font-medium">Status</th>
                      <th className="p-3 text-left text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sentFormsHistory.map((form) => (
                      <tr key={form.id} className="border-b last:border-b-0 hover:bg-muted/30">
                        <td className="p-3 text-sm font-medium">{form.id}</td>
                        <td className="p-3 text-sm">{form.customer}</td>
                        <td className="p-3 text-sm text-muted-foreground">{form.phone}</td>
                        <td className="p-3 text-sm">{form.formName}</td>
                        <td className="p-3">
                          <div className="flex items-center gap-1 text-sm">
                            {getPlatformIcon(form.platform)}
                            {form.platform}
                          </div>
                        </td>
                        <td className="p-3 text-sm text-muted-foreground">{form.sentDate}</td>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(form.status)}
                            {getStatusBadge(form.status)}
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="flex gap-1">
                            <Button variant="ghost" size="sm">
                              View
                            </Button>
                            {form.status === "Pending" && (
                              <Button variant="ghost" size="sm">
                                Resend
                              </Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

export default SendForm
