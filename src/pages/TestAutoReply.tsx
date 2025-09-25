import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  MessageSquare, 
  Send, 
  Bot, 
  User, 
  RotateCcw,
  Trash2,
  Save,
  TestTube,
  Clock
} from "lucide-react";

interface TestMessage {
  id: string;
  userMessage: string;
  autoReply: string;
  timestamp: string;
  template: string;
}

export default function TestAutoReply() {
  const { toast } = useToast();
  const [testMessage, setTestMessage] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [currentResponse, setCurrentResponse] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [testHistory, setTestHistory] = useState<TestMessage[]>([
    {
      id: "1",
      userMessage: "Hi there!",
      autoReply: "Thanks for messaging us! We'll get back to you within 24 hours.",
      timestamp: "2024-01-15 10:30 AM",
      template: "Welcome Message"
    },
    {
      id: "2", 
      userMessage: "What's the status of my order #12345?",
      autoReply: "Thank you for your inquiry! Please allow us to check your order status and we'll respond shortly.",
      timestamp: "2024-01-15 09:15 AM",
      template: "Order Inquiry Reply"
    }
  ]);

  // Sample auto-reply templates
  const replyTemplates = {
    "welcome": {
      name: "Welcome Message",
      response: "Thanks for messaging us! We'll get back to you within 24 hours. 😊"
    },
    "order-inquiry": {
      name: "Order Inquiry Reply", 
      response: "Thank you for your inquiry! Please allow us to check your order status and we'll respond shortly."
    },
    "business-hours": {
      name: "Business Hours Reply",
      response: "We're currently closed. Our business hours are Mon-Fri 9AM-6PM. We'll respond during business hours!"
    },
    "custom": {
      name: "Custom Reply",
      response: "Thank you for contacting us. Your message is important to us and we'll respond as soon as possible."
    }
  };

  const handleSendTest = async () => {
    if (!testMessage.trim()) {
      toast({
        title: "❌ Error",
        description: "Please enter a test message",
        variant: "destructive"
      });
      return;
    }

    if (!selectedTemplate) {
      toast({
        title: "❌ Error", 
        description: "Please select an auto-reply template",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      const template = replyTemplates[selectedTemplate as keyof typeof replyTemplates];
      setCurrentResponse(template.response);
      
      // Add to history
      const newTest: TestMessage = {
        id: Date.now().toString(),
        userMessage: testMessage,
        autoReply: template.response,
        timestamp: new Date().toLocaleString(),
        template: template.name
      };
      
      setTestHistory(prev => [newTest, ...prev]);
      setIsLoading(false);
      
      toast({
        title: "✅ Test Sent",
        description: "Auto-reply response generated successfully",
      });
    }, 1500);
  };

  const handleClearTest = () => {
    setTestMessage("");
    setCurrentResponse("");
    setSelectedTemplate("");
    toast({
      title: "🗑️ Cleared",
      description: "Test data has been cleared",
    });
  };

  const handleRunAgain = () => {
    if (testMessage && selectedTemplate) {
      handleSendTest();
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Page Header */}
        <div className="flex flex-col space-y-2">
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
            <TestTube className="h-8 w-8 text-primary" />
            🧪 Test Auto Reply
          </h1>
          <p className="text-muted-foreground">
            Send a sample message to check how your auto-reply works.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            
            {/* Select Auto Reply Template Card */}
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="h-5 w-5 text-primary" />
                  Select Auto Reply Template
                </CardTitle>
                <CardDescription>
                  Choose which auto-reply rule to test
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                  <SelectTrigger className="focus:ring-primary">
                    <SelectValue placeholder="Choose an auto-reply template" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="welcome">Welcome Message</SelectItem>
                    <SelectItem value="order-inquiry">Order Inquiry Reply</SelectItem>
                    <SelectItem value="business-hours">Business Hours Reply</SelectItem>
                    <SelectItem value="custom">Custom Reply</SelectItem>
                  </SelectContent>
                </Select>
                
                {selectedTemplate && (
                  <div className="mt-4 p-3 bg-muted rounded-lg">
                    <p className="text-sm font-medium text-muted-foreground mb-1">Template Preview:</p>
                    <p className="text-sm text-foreground">
                      {replyTemplates[selectedTemplate as keyof typeof replyTemplates]?.response}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Message Input Card */}
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  Test Message Input
                </CardTitle>
                <CardDescription>
                  Enter a sample customer message
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  value={testMessage}
                  onChange={(e) => setTestMessage(e.target.value)}
                  placeholder="Type your test message here..."
                  className="min-h-24 focus:ring-primary"
                />
                <Button 
                  onClick={handleSendTest}
                  disabled={isLoading}
                  className="w-full bg-primary hover:bg-primary-dark flex items-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                      Testing...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Test Message
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

          </div>

          {/* Right Column */}
          <div className="space-y-6">
            
            {/* System Response Preview Card */}
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  Response Preview
                </CardTitle>
                <CardDescription>
                  See how the auto-reply system responds
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 min-h-48">
                  {/* Chat Preview */}
                  <div className="bg-muted/30 rounded-lg p-4 space-y-4">
                    {testMessage && (
                      <div className="flex justify-end">
                        <div className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg max-w-xs">
                          <div className="flex items-center gap-2 mb-1">
                            <User className="h-3 w-3" />
                            <span className="text-xs font-medium">Customer</span>
                          </div>
                          <p className="text-sm">{testMessage}</p>
                        </div>
                      </div>
                    )}
                    
                    {currentResponse && (
                      <div className="flex justify-start">
                        <div className="bg-primary text-primary-foreground px-4 py-2 rounded-lg max-w-xs">
                          <div className="flex items-center gap-2 mb-1">
                            <Bot className="h-3 w-3" />
                            <span className="text-xs font-medium">Auto Reply</span>
                          </div>
                          <p className="text-sm">{currentResponse}</p>
                        </div>
                      </div>
                    )}
                    
                    {!testMessage && !currentResponse && (
                      <div className="text-center text-muted-foreground py-8">
                        <MessageSquare className="h-12 w-12 mx-auto mb-3 opacity-50" />
                        <p className="text-sm">Send a test message to see the preview</p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

          </div>
        </div>

        {/* History & Logs Card */}
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Test History & Logs
            </CardTitle>
            <CardDescription>
              Previous test attempts with timestamps
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {testHistory.length === 0 ? (
                <div className="text-center text-muted-foreground py-8">
                  <Clock className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p className="text-sm">No test history yet</p>
                </div>
              ) : (
                testHistory.map((test) => (
                  <div key={test.id} className="border rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{test.template}</Badge>
                      <span className="text-xs text-muted-foreground">{test.timestamp}</span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs font-medium text-muted-foreground mb-1 flex items-center gap-1">
                          <User className="h-3 w-3" />
                          Customer Message:
                        </p>
                        <p className="text-sm bg-secondary/50 p-2 rounded">{test.userMessage}</p>
                      </div>
                      
                      <div>
                        <p className="text-xs font-medium text-muted-foreground mb-1 flex items-center gap-1">
                          <Bot className="h-3 w-3" />
                          Auto Reply:
                        </p>
                        <p className="text-sm bg-primary/10 p-2 rounded">{test.autoReply}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons - Sticky Footer */}
        <div className="sticky bottom-6 z-10">
          <Card className="shadow-lg border-t">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-3 justify-end">
                <Button 
                  variant="outline" 
                  onClick={handleClearTest}
                  className="order-3 sm:order-1 flex items-center gap-2"
                >
                  <Trash2 className="h-4 w-4" />
                  Clear Test
                </Button>
                <Button 
                  variant="secondary" 
                  onClick={handleRunAgain}
                  disabled={!testMessage || !selectedTemplate}
                  className="order-2 flex items-center gap-2"
                >
                  <RotateCcw className="h-4 w-4" />
                  Run Again
                </Button>
                <Button 
                  className="order-1 sm:order-3 flex items-center gap-2 bg-primary hover:bg-primary-dark"
                >
                  <Save className="h-4 w-4" />
                  Save Template
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}