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
import { Plus, Send, Copy, Trash2, CheckCircle, Clock, ExternalLink, MessageCircle, Instagram, MessageSquare, Eye, Link as LinkIcon } from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

interface FormField {
  id: string
  label: string
  type: string
  required: boolean
  options?: string[]
}

const defaultFields: FormField[] = [
  { id: "name", label: "Customer Name", type: "text", required: true },
  { id: "phone", label: "Phone Number", type: "tel", required: true },
  { id: "address", label: "Address", type: "textarea", required: false },
  { id: "product", label: "Product Selection", type: "select", required: true, options: ["Product A", "Product B", "Product C"] },
  { id: "quantity", label: "Quantity", type: "number", required: true },
  { id: "notes", label: "Notes / Special Request", type: "textarea", required: false },
]

const sentFormsHistory = [
  {
    id: "ORDER123",
    customer: "Sarah Johnson",
    phone: "+1234567890",
    platform: "WhatsApp",
    link: "https://yourapp.com/form/ORDER123",
    status: "Filled",
    date: "2025-03-28",
  },
  {
    id: "ORDER124",
    customer: "Mike Chen",
    phone: "+1234567891",
    platform: "Messenger",
    link: "https://yourapp.com/form/ORDER124",
    status: "Pending",
    date: "2025-03-28",
  },
  {
    id: "ORDER125",
    customer: "Emma Davis",
    phone: "+1234567892",
    platform: "Instagram",
    link: "https://yourapp.com/form/ORDER125",
    status: "Filled",
    date: "2025-03-27",
  },
  {
    id: "ORDER126",
    customer: "John Smith",
    phone: "+1234567893",
    platform: "WhatsApp",
    link: "https://yourapp.com/form/ORDER126",
    status: "Sent",
    date: "2025-03-27",
  },
]

const SendForm = () => {
  const { toast } = useToast()
  const [formFields, setFormFields] = useState<FormField[]>(defaultFields)
  const [formName, setFormName] = useState("Order Form")
  const [generatedLink, setGeneratedLink] = useState("")
  const [selectedPlatform, setSelectedPlatform] = useState("whatsapp")
  const [customerContact, setCustomerContact] = useState("")
  const [quickMessage, setQuickMessage] = useState("Please fill this form to confirm your order.")
  const [statusFilter, setStatusFilter] = useState("all")

  const handleGenerateLink = () => {
    const formId = `ORDER${Math.floor(Math.random() * 10000)}`
    const link = `https://yourapp.com/form/${formId}`
    setGeneratedLink(link)
    toast({
      title: "Link Generated",
      description: "Your unique form link has been created.",
    })
  }

  const handleCopyLink = () => {
    if (generatedLink) {
      navigator.clipboard.writeText(generatedLink)
      toast({
        title: "Link Copied",
        description: "Form link copied to clipboard.",
      })
    } else {
      toast({
        title: "No Link Available",
        description: "Please generate a link first.",
        variant: "destructive",
      })
    }
  }

  const handleSendForm = () => {
    if (!customerContact) {
      toast({
        title: "Missing Information",
        description: "Please enter customer contact details.",
        variant: "destructive",
      })
      return
    }

    if (!generatedLink) {
      toast({
        title: "No Link Generated",
        description: "Please generate a form link first.",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Form Sent Successfully",
      description: `Form link sent to customer via ${selectedPlatform}.`,
    })
    setCustomerContact("")
  }

  const handleAddCustomField = () => {
    const newField: FormField = {
      id: `custom_${Date.now()}`,
      label: "Custom Field",
      type: "text",
      required: false,
    }
    setFormFields([...formFields, newField])
  }

  const handleRemoveField = (fieldId: string) => {
    setFormFields(formFields.filter(field => field.id !== fieldId))
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Filled":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "Pending":
        return <Clock className="h-4 w-4 text-yellow-600" />
      case "Sent":
        return <Send className="h-4 w-4 text-blue-600" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      Filled: "default",
      Pending: "secondary",
      Sent: "outline",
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

  const filteredForms = statusFilter === "all" 
    ? sentFormsHistory 
    : sentFormsHistory.filter(form => form.status.toLowerCase() === statusFilter)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Send Form</h1>
            <p className="text-muted-foreground">Generate and send order forms to customers instantly.</p>
          </div>
          <Button onClick={handleGenerateLink}>
            <Plus className="mr-2 h-4 w-4" />
            Create New Form
          </Button>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Form Builder Panel (Left/Main) */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Form Builder</CardTitle>
                  <CardDescription>Customize your order/inquiry form</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Eye className="mr-2 h-4 w-4" />
                  Preview Form
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="form-name">Form Name</Label>
                <Input
                  id="form-name"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g., Order Form"
                />
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-base">Form Fields</Label>
                  <Button variant="outline" size="sm" onClick={handleAddCustomField}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Custom Field
                  </Button>
                </div>

                <div className="space-y-3">
                  {formFields.map((field) => (
                    <Card key={field.id} className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="flex-1 space-y-3">
                          <div className="flex items-center gap-2">
                            <Input
                              value={field.label}
                              onChange={(e) => {
                                setFormFields(formFields.map(f => 
                                  f.id === field.id ? { ...f, label: e.target.value } : f
                                ))
                              }}
                              placeholder="Field label"
                              className="font-medium"
                            />
                            <Select
                              value={field.type}
                              onValueChange={(value) => {
                                setFormFields(formFields.map(f => 
                                  f.id === field.id ? { ...f, type: value } : f
                                ))
                              }}
                            >
                              <SelectTrigger className="w-[140px]">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="text">Text</SelectItem>
                                <SelectItem value="tel">Phone</SelectItem>
                                <SelectItem value="number">Number</SelectItem>
                                <SelectItem value="textarea">Textarea</SelectItem>
                                <SelectItem value="select">Select</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="flex items-center gap-2">
                            <Checkbox
                              id={`required-${field.id}`}
                              checked={field.required}
                              onCheckedChange={(checked) => {
                                setFormFields(formFields.map(f => 
                                  f.id === field.id ? { ...f, required: checked === true } : f
                                ))
                              }}
                            />
                            <Label htmlFor={`required-${field.id}`} className="text-sm cursor-pointer">
                              Required field
                            </Label>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveField(field.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Form Link Generator & Send Options (Right Panel) */}
          <div className="space-y-6">
            {/* Link Generator */}
            <Card>
              <CardHeader>
                <CardTitle>Form Link Generator</CardTitle>
                <CardDescription>Generate unique shareable link</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full" onClick={handleGenerateLink}>
                  <LinkIcon className="mr-2 h-4 w-4" />
                  Generate Link
                </Button>

                {generatedLink && (
                  <div className="space-y-3">
                    <Separator />
                    <div className="space-y-2">
                      <Label className="text-xs text-muted-foreground">Generated Link</Label>
                      <div className="flex items-center gap-2 p-3 rounded-md bg-muted text-sm break-all">
                        {generatedLink}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1" onClick={handleCopyLink}>
                        <Copy className="mr-2 h-4 w-4" />
                        Copy Link
                      </Button>
                      <Button variant="outline" className="flex-1" onClick={() => window.open(generatedLink, '_blank')}>
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Open
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Send Options */}
            <Card>
              <CardHeader>
                <CardTitle>Send Options</CardTitle>
                <CardDescription>Send link to customers</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Choose Platform</Label>
                  <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="whatsapp">
                        <div className="flex items-center gap-2">
                          <MessageCircle className="h-4 w-4" />
                          WhatsApp
                        </div>
                      </SelectItem>
                      <SelectItem value="messenger">
                        <div className="flex items-center gap-2">
                          <MessageSquare className="h-4 w-4" />
                          Messenger
                        </div>
                      </SelectItem>
                      <SelectItem value="instagram">
                        <div className="flex items-center gap-2">
                          <Instagram className="h-4 w-4" />
                          Instagram
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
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
                        ? "Messenger ID"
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
                    placeholder="Enter message to send with the link"
                    rows={3}
                    value={quickMessage}
                    onChange={(e) => setQuickMessage(e.target.value)}
                  />
                </div>

                <Button className="w-full" onClick={handleSendForm}>
                  <Send className="mr-2 h-4 w-4" />
                  Send Form
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Form History / Status */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Form History / Status</CardTitle>
                <CardDescription>Track sent forms and submission status</CardDescription>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Forms</SelectItem>
                  <SelectItem value="filled">Filled</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="sent">Sent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b bg-muted/50">
                    <tr>
                      <th className="p-3 text-left text-sm font-medium">Customer Name</th>
                      <th className="p-3 text-left text-sm font-medium">Platform</th>
                      <th className="p-3 text-left text-sm font-medium">Link</th>
                      <th className="p-3 text-left text-sm font-medium">Status</th>
                      <th className="p-3 text-left text-sm font-medium">Date</th>
                      <th className="p-3 text-left text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredForms.map((form) => (
                      <tr key={form.id} className="border-b last:border-b-0 hover:bg-muted/30">
                        <td className="p-3">
                          <div>
                            <div className="text-sm font-medium">{form.customer}</div>
                            <div className="text-xs text-muted-foreground">{form.phone}</div>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="flex items-center gap-2 text-sm">
                            {getPlatformIcon(form.platform)}
                            {form.platform}
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <code className="text-xs bg-muted px-2 py-1 rounded">{form.id}</code>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="h-6 w-6 p-0"
                              onClick={() => {
                                navigator.clipboard.writeText(form.link)
                                toast({ title: "Link Copied", description: "Form link copied to clipboard." })
                              }}
                            >
                              <Copy className="h-3 w-3" />
                            </Button>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(form.status)}
                            {getStatusBadge(form.status)}
                          </div>
                        </td>
                        <td className="p-3 text-sm text-muted-foreground">{form.date}</td>
                        <td className="p-3">
                          <div className="flex gap-1">
                            <Button variant="ghost" size="sm" onClick={() => window.open(form.link, '_blank')}>
                              View
                            </Button>
                            {(form.status === "Pending" || form.status === "Sent") && (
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
