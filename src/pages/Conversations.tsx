import { useState } from "react"
import { DashboardLayout } from "@/components/DashboardLayout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { 
  Search, 
  Send, 
  RotateCcw, 
  MoreVertical, 
  Phone, 
  ShoppingBag, 
  FileText, 
  Clock,
  Circle
} from "lucide-react"

// Mock data for conversations
const conversations = [
  {
    id: 1,
    customer: { name: "Sarah Johnson", avatar: "", phone: "+1 234-567-8900" },
    lastMessage: "Thanks for the quick response! When will my order arrive?",
    timestamp: "2m ago",
    unreadCount: 2,
    isActive: true,
    status: "online"
  },
  {
    id: 2,
    customer: { name: "Mike Chen", avatar: "", phone: "+1 234-567-8901" },
    lastMessage: "I need to update my shipping address",
    timestamp: "1h ago",
    unreadCount: 0,
    isActive: false,
    status: "offline"
  },
  {
    id: 3,
    customer: { name: "Emma Davis", avatar: "", phone: "+1 234-567-8902" },
    lastMessage: "Is this product available in size L?",
    timestamp: "3h ago",
    unreadCount: 1,
    isActive: false,
    status: "online"
  },
  {
    id: 4,
    customer: { name: "John Smith", avatar: "", phone: "+1 234-567-8903" },
    lastMessage: "Perfect! I'll proceed with the payment",
    timestamp: "Yesterday",
    unreadCount: 0,
    isActive: false,
    status: "offline"
  }
]

const chatMessages = [
  {
    id: 1,
    type: "customer",
    message: "Hi! I'm interested in your premium subscription plan",
    timestamp: "10:30 AM",
    date: "Today"
  },
  {
    id: 2,
    type: "ai",
    message: "Hello! I'd be happy to help you with our premium plan. It includes unlimited features, priority support, and advanced analytics. Would you like me to send you more details?",
    timestamp: "10:32 AM",
    date: "Today"
  },
  {
    id: 3,
    type: "customer",
    message: "Yes please! Also, do you have any current promotions?",
    timestamp: "10:35 AM",
    date: "Today"
  },
  {
    id: 4,
    type: "ai",
    message: "Great news! We currently have a 20% discount for new premium subscribers. The plan normally costs $49/month, but with the promotion it's just $39/month for the first 3 months.",
    timestamp: "10:37 AM",
    date: "Today"
  },
  {
    id: 5,
    type: "customer",
    message: "Thanks for the quick response! When will my order arrive?",
    timestamp: "2:15 PM",
    date: "Today"
  }
]

const Conversations = () => {
  const [searchQuery, setSearchQuery] = useState("")
  const [aiSuggestion, setAiSuggestion] = useState("Your order is currently being processed and will be shipped within 24 hours. You'll receive a tracking number once it's dispatched.")
  const [autoReplyEnabled, setAutoReplyEnabled] = useState(true)
  const [selectedConversation, setSelectedConversation] = useState(conversations[0])

  const filteredConversations = conversations.filter(conv =>
    conv.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.customer.phone.includes(searchQuery)
  )

  const regenerateAiSuggestion = () => {
    const suggestions = [
      "Your order is currently being processed and will be shipped within 24 hours. You'll receive a tracking number once it's dispatched.",
      "Thank you for your inquiry! Your order is in our fulfillment center and will be shipped today. Expected delivery is 2-3 business days.",
      "I can help you track your order. It's currently in transit and should arrive by tomorrow evening. Would you like me to send you the tracking link?"
    ]
    const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)]
    setAiSuggestion(randomSuggestion)
  }

  return (
    <DashboardLayout>
      <div className="flex h-[calc(100vh-2rem)] gap-4">
        {/* Left Sidebar - Conversations List */}
        <div className="w-80 flex flex-col bg-card border border-border rounded-lg shadow-sm">
          {/* Search Header */}
          <div className="p-4 border-b border-border">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search customers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Conversations List */}
          <div className="flex-1 overflow-y-auto">
            {filteredConversations.map((conversation) => (
              <div
                key={conversation.id}
                className={`p-4 border-b border-border cursor-pointer transition-colors hover:bg-muted/50 ${
                  conversation.isActive ? 'bg-primary/5 border-l-4 border-l-primary' : ''
                }`}
                onClick={() => setSelectedConversation(conversation)}
              >
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={conversation.customer.avatar} />
                      <AvatarFallback className="bg-primary/10 text-primary font-medium">
                        {conversation.customer.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <Circle 
                      className={`absolute -bottom-1 -right-1 h-3 w-3 ${
                        conversation.status === 'online' ? 'text-success fill-success' : 'text-muted-foreground fill-muted-foreground'
                      }`}
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-medium text-sm truncate">{conversation.customer.name}</h4>
                      <span className="text-xs text-muted-foreground">{conversation.timestamp}</span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
                  </div>
                  
                  {conversation.unreadCount > 0 && (
                    <Badge variant="notification" className="min-w-[1.25rem] h-5">
                      {conversation.unreadCount}
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col bg-card border border-border rounded-lg shadow-sm">
          {/* Chat Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={selectedConversation.customer.avatar} />
                <AvatarFallback className="bg-primary/10 text-primary text-sm">
                  {selectedConversation.customer.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-medium">{selectedConversation.customer.name}</h3>
                <div className="flex items-center gap-2">
                  <Circle className={`h-2 w-2 ${selectedConversation.status === 'online' ? 'text-success fill-success' : 'text-muted-foreground fill-muted-foreground'}`} />
                  <span className="text-xs text-muted-foreground capitalize">{selectedConversation.status}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <ShoppingBag className="h-4 w-4 mr-2" />
                Order Summary
              </Button>
              <Button variant="ghost" size="sm">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {chatMessages.map((message, index) => {
              const showDateDivider = index === 0 || chatMessages[index - 1].date !== message.date
              
              return (
                <div key={message.id}>
                  {showDateDivider && (
                    <div className="flex items-center gap-4 my-6">
                      <div className="flex-1 h-px bg-border"></div>
                      <span className="text-xs text-muted-foreground font-medium px-3 py-1 bg-muted rounded-full">
                        {message.date}
                      </span>
                      <div className="flex-1 h-px bg-border"></div>
                    </div>
                  )}
                  
                  <div className={`flex ${message.type === 'customer' ? 'justify-start' : 'justify-end'}`}>
                    <div className={`max-w-[70%] ${message.type === 'customer' ? 'order-2' : 'order-1'}`}>
                      <div
                        className={`px-4 py-2 rounded-lg shadow-sm ${
                          message.type === 'customer'
                            ? 'bg-muted text-foreground'
                            : 'bg-primary text-primary-foreground'
                        }`}
                      >
                        <p className="text-sm">{message.message}</p>
                      </div>
                      <div className={`mt-1 flex ${message.type === 'customer' ? 'justify-start' : 'justify-end'}`}>
                        <span className="text-xs text-muted-foreground">{message.timestamp}</span>
                      </div>
                    </div>
                    
                    {message.type === 'customer' && (
                      <Avatar className="h-6 w-6 order-1 mr-2 mt-auto">
                        <AvatarFallback className="bg-muted text-xs">
                          {selectedConversation.customer.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Reply Section */}
          <div className="p-4 border-t border-border bg-muted/20">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">AI Suggested Reply</label>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">Auto-Reply</span>
                  <Switch
                    checked={autoReplyEnabled}
                    onCheckedChange={setAutoReplyEnabled}
                    className="data-[state=checked]:bg-primary"
                  />
                </div>
              </div>
              
              <Textarea
                value={aiSuggestion}
                onChange={(e) => setAiSuggestion(e.target.value)}
                className="min-h-[80px] resize-none"
                placeholder="AI will suggest a reply..."
              />
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={regenerateAiSuggestion}>
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Regenerate
                </Button>
                <Button className="bg-gradient-primary">
                  <Send className="h-4 w-4 mr-2" />
                  Send Reply
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Customer Info */}
        <div className="w-80 bg-card border border-border rounded-lg shadow-sm p-4">
          <div className="space-y-6">
            <div>
              <h3 className="font-medium mb-4">Customer Details</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {selectedConversation.customer.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{selectedConversation.customer.name}</p>
                    <p className="text-sm text-muted-foreground">{selectedConversation.customer.phone}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <p className="text-2xl font-bold text-primary">5</p>
                    <p className="text-xs text-muted-foreground">Total Orders</p>
                  </div>
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <p className="text-2xl font-bold text-success">$428</p>
                    <p className="text-xs text-muted-foreground">Total Spent</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">Quick Actions</h4>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <ShoppingBag className="h-4 w-4 mr-2" />
                  Confirm Order
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Send Form
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Clock className="h-4 w-4 mr-2" />
                  Schedule Follow Up
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Phone className="h-4 w-4 mr-2" />
                  Call Customer
                </Button>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">Payment Status</h4>
              <div className="p-3 bg-success/10 border border-success/20 rounded-lg">
                <div className="flex items-center gap-2">
                  <Circle className="h-3 w-3 text-success fill-success" />
                  <span className="text-sm font-medium text-success">Payment Complete</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Last payment: $89.99 on Dec 15</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Conversations