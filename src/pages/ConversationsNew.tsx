import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useConversation } from "@/hooks/useConversation";
import { 
  Send, 
  ShoppingBag,
  Loader2,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

const ConversationsNew = () => {
  const [messageInput, setMessageInput] = useState("");
  const [customerPhone] = useState("+8801711111111"); // Demo phone
  const [platform] = useState("messenger");
  
  const { messages, conversationState, orderCreated, sendMessage, isGenerating } = useConversation(customerPhone, platform);

  const handleSend = async () => {
    if (!messageInput.trim() || isGenerating) return;
    
    await sendMessage(messageInput);
    setMessageInput("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Calculate order completion percentage
  const orderProgress = conversationState ? 
    [
      conversationState.customer_name,
      conversationState.product_name,
      conversationState.quantity,
      conversationState.delivery_address,
      conversationState.phone_number
    ].filter(Boolean).length * 20 : 0;

  return (
    <DashboardLayout>
      <div className="flex h-[calc(100vh-2rem)] gap-4">
        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col bg-card border border-border rounded-lg shadow-sm">
          {/* Chat Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div>
              <h3 className="font-medium">AI অর্ডার কালেকশন টেস্ট</h3>
              <p className="text-sm text-muted-foreground">প্ল্যাটফর্ম: {platform}</p>
            </div>
            {orderCreated && (
              <Badge className="bg-success/10 text-success border-success/20">
                <CheckCircle2 className="h-3 w-3 mr-1" />
                অর্ডার তৈরি হয়েছে
              </Badge>
            )}
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && (
              <div className="text-center text-muted-foreground py-8">
                <ShoppingBag className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>গ্রাহকের বার্তা পাঠান এবং AI স্বয়ংক্রিয়ভাবে অর্ডার সংগ্রহ করবে</p>
              </div>
            )}
            
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.type === 'customer' ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[70%]`}>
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
            ))}
            
            {isGenerating && (
              <div className="flex justify-end">
                <div className="bg-primary/10 text-primary px-4 py-2 rounded-lg flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-sm">AI উত্তর তৈরি করছে...</span>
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
                placeholder="গ্রাহকের বার্তা লিখুন... (যেমন: আমি ২টি হুডি কিনতে চাই)"
                className="min-h-[60px] resize-none"
                disabled={isGenerating}
              />
              <Button 
                onClick={handleSend} 
                disabled={!messageInput.trim() || isGenerating}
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
              <h3 className="font-medium mb-4">অর্ডার তথ্য সংগ্রহ</h3>
              
              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">সম্পূর্ণতা</span>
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
                  label="গ্রাহকের নাম"
                  value={conversationState?.customer_name}
                />
                <OrderField 
                  label="পণ্য"
                  value={conversationState?.product_name}
                />
                {conversationState?.product_size && (
                  <OrderField 
                    label="সাইজ"
                    value={conversationState.product_size}
                  />
                )}
                <OrderField 
                  label="পরিমাণ"
                  value={conversationState?.quantity?.toString()}
                />
                <OrderField 
                  label="ঠিকানা"
                  value={conversationState?.delivery_address}
                />
                <OrderField 
                  label="ফোন নম্বর"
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
                      <p className="font-medium text-success">সব তথ্য সংগ্রহ করা হয়েছে!</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        অর্ডারটি স্বয়ংক্রিয়ভাবে সিস্টেমে যুক্ত হয়েছে
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {!conversationState && (
              <Card className="border-primary/20 bg-primary/5">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-primary">AI সহায়ক প্রস্তুত</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        গ্রাহক অর্ডার করতে চাইলে AI স্বয়ংক্রিয়ভাবে তথ্য সংগ্রহ করবে
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

const OrderField = ({ label, value }: { label: string; value?: string }) => (
  <div className="flex justify-between items-center p-2 bg-muted/30 rounded">
    <span className="text-sm text-muted-foreground">{label}</span>
    {value ? (
      <span className="text-sm font-medium">{value}</span>
    ) : (
      <span className="text-sm text-muted-foreground italic">অপেক্ষমাণ...</span>
    )}
  </div>
);

export default ConversationsNew;
