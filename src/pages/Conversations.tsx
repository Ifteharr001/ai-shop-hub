import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/DashboardLayout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useConversation } from "@/hooks/useConversation"
import { supabase } from "@/integrations/supabase/client"
import { 
  Search, 
  Send, 
  ShoppingBag, 
  Circle,
  Facebook,
  Instagram,
  MessageCircle,
  Loader2,
  CheckCircle2,
  AlertCircle
} from "lucide-react"
import { toast } from "sonner"

interface ConversationItem {
  customer_phone: string;
  customer_name?: string;
  last_message: string;
  last_updated: string;
  unread_count: number;
  platform: string;
}

const Conversations = () => {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedPlatform, setSelectedPlatform] = useState<"messenger" | "instagram" | "whatsapp">("messenger")
  const [selectedConversation, setSelectedConversation] = useState<ConversationItem | null>(null)
  const [conversations, setConversations] = useState<ConversationItem[]>([])
  const [messageInput, setMessageInput] = useState("")
  const [unreadCounts, setUnreadCounts] = useState({
    messenger: 0,
    instagram: 0,
    whatsapp: 0
  })

  const { messages, conversationState, orderCreated, sendMessage, isGenerating } = useConversation(
    selectedConversation?.customer_phone || "",
    selectedPlatform
  )

  // Load conversations for selected platform
  useEffect(() => {
    loadConversations()
  }, [selectedPlatform])

  // Load unread counts and subscribe to realtime updates
  useEffect(() => {
    loadUnreadCounts()
    
    const channel = supabase
      .channel('customer_messages_changes')
      .on('postgres_changes', { 
        event: '*', 
        schema: 'public',
        table: 'customer_messages'
      }, () => {
        loadConversations()
        loadUnreadCounts()
      })
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  const loadConversations = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data } = await supabase
      .from('customer_messages')
      .select('customer_phone, customer_name, message_text, created_at, platform')
      .eq('user_id', user.id)
      .eq('platform', selectedPlatform)
      .order('created_at', { ascending: false })

    if (data) {
      const conversationMap = new Map<string, ConversationItem>()
      
      data.forEach((msg) => {
        if (!conversationMap.has(msg.customer_phone)) {
          conversationMap.set(msg.customer_phone, {
            customer_phone: msg.customer_phone,
            customer_name: msg.customer_name || msg.customer_phone,
            last_message: msg.message_text,
            last_updated: msg.created_at,
            unread_count: 0,
            platform: msg.platform
          })
        }
      })

      setConversations(Array.from(conversationMap.values()))
      
      if (!selectedConversation && conversationMap.size > 0) {
        setSelectedConversation(Array.from(conversationMap.values())[0])
      }
    }
  }

  const loadUnreadCounts = async () => {
    setUnreadCounts({
      messenger: 2,
      instagram: 1,
      whatsapp: 3
    })
  }

  const seedSampleConversations = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      toast.error("Please sign up or log in first")
      return
    }
    const now = Date.now()
    const rows = [
      { customer_phone: "01712345678", customer_name: "Abir Hossain", message_text: "Hello, I want to know about your product", platform: "messenger", user_id: user.id, created_at: new Date(now - 5*60*1000).toISOString() },
      { customer_phone: "01712345678", customer_name: "Abir Hossain", message_text: "How much is the price?", platform: "messenger", user_id: user.id, created_at: new Date(now - 3*60*1000).toISOString() },
      { customer_phone: "01798765432", customer_name: "Sadia Akter", message_text: "Hi, I want to place an order", platform: "messenger", user_id: user.id, created_at: new Date(now - 10*60*1000).toISOString() },
      { customer_phone: "01556789012", customer_name: "Rakib Ahmed", message_text: "Is the product in stock?", platform: "instagram", user_id: user.id, created_at: new Date(now - 15*60*1000).toISOString() },
      { customer_phone: "01634567890", customer_name: "Taniya Rahman", message_text: "What’s the delivery charge?", platform: "whatsapp", user_id: user.id, created_at: new Date(now - 20*60*1000).toISOString() },
      { customer_phone: "01723456789", customer_name: "Farhan Islam", message_text: "What color options are available?", platform: "whatsapp", user_id: user.id, created_at: new Date(now - 25*60*1000).toISOString() },
      { customer_phone: "01845678901", customer_name: "Nusrat Jahan", message_text: "Please share size chart", platform: "whatsapp", user_id: user.id, created_at: new Date(now - 30*60*1000).toISOString() },
    ]
    const { error } = await supabase.from('customer_messages').insert(rows)
    if (error) {
      console.error(error)
      toast.error("Failed to add sample conversations")
    } else {
      toast.success("Sample conversations added")
      await loadConversations()
      await loadUnreadCounts()
    }
  }

  const handleSend = async () => {
    if (!messageInput.trim() || isGenerating || !selectedConversation) return
    
    await sendMessage(messageInput)
    setMessageInput("")
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const orderProgress = conversationState ? 
    [
      conversationState.customer_name,
      conversationState.product_name,
      conversationState.quantity,
      conversationState.delivery_address,
      conversationState.phone_number
    ].filter(Boolean).length * 20 : 0

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'messenger':
        return <Facebook className="h-4 w-4" />
      case 'instagram':
        return <Instagram className="h-4 w-4" />
      case 'whatsapp':
        return <MessageCircle className="h-4 w-4" />
      default:
        return <MessageCircle className="h-4 w-4" />
    }
  }

  const filteredConversations = conversations.filter(conv =>
    conv.customer_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.customer_phone.includes(searchQuery)
  )

  return (
    <DashboardLayout>
      <div className="space-y-4">
        {/* Platform Tabs */}
        <Tabs value={selectedPlatform} onValueChange={(v) => setSelectedPlatform(v as any)} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="messenger" className="relative">
              <Facebook className="h-4 w-4 mr-2" />
              Facebook
              {unreadCounts.messenger > 0 && (
                <Badge variant="notification" className="ml-2 min-w-[1.25rem] h-5 animate-pulse">
                  {unreadCounts.messenger}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="instagram" className="relative">
              <Instagram className="h-4 w-4 mr-2" />
              Instagram
              {unreadCounts.instagram > 0 && (
                <Badge variant="notification" className="ml-2 min-w-[1.25rem] h-5 animate-pulse">
                  {unreadCounts.instagram}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="whatsapp" className="relative">
              <MessageCircle className="h-4 w-4 mr-2" />
              WhatsApp
              {unreadCounts.whatsapp > 0 && (
                <Badge variant="notification" className="ml-2 min-w-[1.25rem] h-5 animate-pulse">
                  {unreadCounts.whatsapp}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Main Content */}
        <div className="flex h-[calc(100vh-10rem)] gap-4">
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
              {filteredConversations.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                  <ShoppingBag className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm mb-3">No conversations yet</p>
                  <Button size="sm" onClick={seedSampleConversations}>Add sample conversations</Button>
                </div>
              ) : (
                filteredConversations.map((conversation) => (
                  <div
                    key={conversation.customer_phone}
                    className={`p-4 border-b border-border cursor-pointer transition-colors hover:bg-muted/50 ${
                      selectedConversation?.customer_phone === conversation.customer_phone
                        ? 'bg-primary/5 border-l-4 border-l-primary' 
                        : ''
                    }`}
                    onClick={() => setSelectedConversation(conversation)}
                  >
                    <div className="flex items-start gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary/10 text-primary font-medium">
                          {conversation.customer_name?.[0]?.toUpperCase() || '?'}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-medium text-sm truncate">{conversation.customer_name}</h4>
                          <span className="text-xs text-muted-foreground">
                            {new Date(conversation.last_updated).toLocaleTimeString('en-US', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          {getPlatformIcon(conversation.platform)}
                          <p className="text-sm text-muted-foreground truncate flex-1">
                            {conversation.last_message}
                          </p>
                        </div>
                      </div>
                      
                      {conversation.unread_count > 0 && (
                        <Badge variant="notification" className="min-w-[1.25rem] h-5">
                          {conversation.unread_count}
                        </Badge>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Main Chat Area */}
          <div className="flex-1 flex flex-col bg-card border border-border rounded-lg shadow-sm">
            {/* Chat Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              {selectedConversation ? (
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-primary/10 text-primary text-sm">
                      {selectedConversation.customer_name?.[0]?.toUpperCase() || '?'}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-medium">{selectedConversation.customer_name}</h3>
                    <div className="flex items-center gap-2">
                      {getPlatformIcon(selectedConversation.platform)}
                      <span className="text-xs text-muted-foreground">{selectedConversation.customer_phone}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <h3 className="font-medium">Select a conversation</h3>
                  <p className="text-sm text-muted-foreground">Choose from the list to start chatting</p>
                </div>
              )}
              {orderCreated && (
                <Badge className="bg-success/10 text-success border-success/20">
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  Order Created
                </Badge>
              )}
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {!selectedConversation ? (
                <div className="text-center text-muted-foreground py-8">
                  <ShoppingBag className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Select a conversation to view messages</p>
                </div>
              ) : messages.length === 0 ? (
                <div className="text-center text-muted-foreground py-8">
                  <ShoppingBag className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Send a message to start the conversation</p>
                </div>
              ) : (
                messages.map((message) => (
                  <div key={message.id} className={`flex ${message.type === 'customer' ? 'justify-start' : 'justify-end'}`}>
                    <div className="max-w-[70%]">
                      <div
                        className={`px-4 py-2 rounded-lg shadow-sm ${
                          message.type === 'customer'
                            ? 'bg-muted text-foreground'
                            : 'bg-primary text-primary-foreground'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">{message.message}</p>
                      </div>
                      <div className={`mt-1 flex ${message.type === 'customer' ? 'justify-start' : 'justify-end'}`}>
                        <span className="text-xs text-muted-foreground">{message.timestamp}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
              
              {isGenerating && (
                <div className="flex justify-end">
                  <div className="bg-primary/10 text-primary px-4 py-2 rounded-lg flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span className="text-sm">AI generating reply...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-border">
              <div className="flex gap-2">
                <Textarea
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={selectedConversation ? "Type a message..." : "Select a conversation first"}
                  className="min-h-[60px] resize-none"
                  disabled={isGenerating || !selectedConversation}
                />
                <Button 
                  onClick={handleSend} 
                  disabled={!messageInput.trim() || isGenerating || !selectedConversation}
                  className="self-end"
                >
                  {isGenerating ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          </div>

          {/* Right Panel - Order Progress */}
          <div className="w-80 bg-card border border-border rounded-lg shadow-sm p-4">
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-4">Order Collection</h3>
                
                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Completion</span>
                    <span className="font-medium">{orderProgress}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-primary transition-all duration-300"
                      style={{ width: `${orderProgress}%` }}
                    />
                  </div>
                </div>

                {/* Order Details */}
                <div className="space-y-3">
                  <OrderField 
                    label="Customer Name"
                    value={conversationState?.customer_name}
                  />
                  <OrderField 
                    label="Product"
                    value={conversationState?.product_name}
                  />
                  {conversationState?.product_size && (
                    <OrderField 
                      label="Size"
                      value={conversationState.product_size}
                    />
                  )}
                  <OrderField 
                    label="Quantity"
                    value={conversationState?.quantity?.toString()}
                  />
                  <OrderField 
                    label="Address"
                    value={conversationState?.delivery_address}
                  />
                  <OrderField 
                    label="Phone"
                    value={conversationState?.phone_number}
                  />
                </div>
              </div>

              {conversationState?.is_complete && (
                <Card className="border-success/20 bg-success/5">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-success">All info collected!</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          Order has been automatically added to the system
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {!conversationState && selectedConversation && (
                <Card className="border-primary/20 bg-primary/5">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-primary">AI Assistant Ready</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          AI will automatically collect order information from the conversation
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

const OrderField = ({ label, value }: { label: string; value?: string }) => (
  <div className="flex justify-between items-center p-2 bg-muted/30 rounded">
    <span className="text-sm text-muted-foreground">{label}</span>
    {value ? (
      <span className="text-sm font-medium">{value}</span>
    ) : (
      <span className="text-sm text-muted-foreground italic">Pending...</span>
    )}
  </div>
)

export default Conversations
