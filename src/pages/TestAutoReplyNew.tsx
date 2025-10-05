import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MessageCircle, Send, Sparkles, Bot, User, Clock } from "lucide-react";
import { useProducts } from "@/hooks/useProducts";
import { useAIReply } from "@/hooks/useAIReply";
import { Skeleton } from "@/components/ui/skeleton";

export default function TestAutoReplyNew() {
  const { products, isLoading: productsLoading } = useProducts();
  const { generateReply, isGenerating } = useAIReply();
  
  const [testMessage, setTestMessage] = useState("");
  const [platform, setPlatform] = useState("messenger");
  const [aiReply, setAiReply] = useState("");
  const [detectedIntent, setDetectedIntent] = useState("");
  const [detectedProducts, setDetectedProducts] = useState<string[]>([]);

  const handleSendTest = async () => {
    if (!testMessage.trim()) return;

    const result = await generateReply(testMessage, products, platform);
    
    if (result) {
      setAiReply(result.reply);
      setDetectedIntent(result.detectedIntent);
      setDetectedProducts(result.detectedProducts || []);
    }
  };

  const handleClear = () => {
    setTestMessage("");
    setAiReply("");
    setDetectedIntent("");
    setDetectedProducts([]);
  };

  const platformIcons: Record<string, string> = {
    messenger: "💬",
    whatsapp: "📱",
    instagram: "📸"
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Bot className="h-8 w-8 text-primary" />
            AI Auto Reply Test
          </h1>
          <p className="text-muted-foreground mt-2">
            আপনার AI রিপ্লাই সিস্টেম টেস্ট করুন। গ্রাহকের মেসেজ টাইপ করুন এবং AI উত্তর দেখুন।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Input Section */}
          <div className="space-y-6">
            {/* Platform Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">প্ল্যাটফর্ম নির্বাচন করুন</CardTitle>
              </CardHeader>
              <CardContent>
                <Select value={platform} onValueChange={setPlatform}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="messenger">💬 Messenger</SelectItem>
                    <SelectItem value="whatsapp">📱 WhatsApp</SelectItem>
                    <SelectItem value="instagram">📸 Instagram</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            {/* Test Message */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <User className="h-5 w-5" />
                  গ্রাহকের মেসেজ
                </CardTitle>
                <CardDescription>
                  একটি টেস্ট মেসেজ লিখুন (বাংলা বা ইংলিশ)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Textarea
                    value={testMessage}
                    onChange={(e) => setTestMessage(e.target.value)}
                    placeholder="উদাহরণ: আপনার T-Shirt এর দাম কত? স্টকে আছে?"
                    className="min-h-32"
                  />
                </div>

                <div className="flex gap-2">
                  <Button 
                    onClick={handleSendTest} 
                    disabled={!testMessage.trim() || isGenerating}
                    className="flex-1"
                  >
                    {isGenerating ? (
                      <>
                        <Sparkles className="h-4 w-4 mr-2 animate-spin" />
                        AI চিন্তা করছে...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        AI উত্তর তৈরি করুন
                      </>
                    )}
                  </Button>
                  <Button variant="outline" onClick={handleClear}>
                    Clear
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Products Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">আপনার পণ্য তালিকা</CardTitle>
                <CardDescription>
                  AI এই পণ্যগুলো সম্পর্কে জানে
                </CardDescription>
              </CardHeader>
              <CardContent>
                {productsLoading ? (
                  <div className="space-y-2">
                    <Skeleton className="h-8 w-full" />
                    <Skeleton className="h-8 w-full" />
                  </div>
                ) : products.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    কোনো পণ্য যোগ করা হয়নি। প্রথমে "Add Product" থেকে পণ্য যোগ করুন।
                  </p>
                ) : (
                  <div className="space-y-2">
                    {products.slice(0, 5).map((product) => (
                      <div key={product.id} className="flex justify-between items-center border-b pb-2">
                        <span className="font-medium">{product.name}</span>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{product.price} টাকা</Badge>
                          <Badge variant={product.stock > 0 ? "default" : "destructive"}>
                            Stock: {product.stock}
                          </Badge>
                        </div>
                      </div>
                    ))}
                    {products.length > 5 && (
                      <p className="text-xs text-muted-foreground">
                        আরো {products.length - 5}টি পণ্য...
                      </p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right: AI Response */}
          <div className="space-y-6">
            {/* AI Reply */}
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Bot className="h-5 w-5 text-primary" />
                  AI এর উত্তর
                </CardTitle>
                <CardDescription>
                  {platformIcons[platform]} {platform} থেকে পাঠানো হবে
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isGenerating ? (
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-5/6" />
                  </div>
                ) : aiReply ? (
                  <div className="space-y-4">
                    <div className="bg-primary/5 p-4 rounded-lg border border-primary/10">
                      <p className="whitespace-pre-wrap">{aiReply}</p>
                    </div>

                    {/* Analysis */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Label className="text-sm font-medium">Detected Intent:</Label>
                        <Badge variant="secondary">{detectedIntent}</Badge>
                      </div>
                      
                      {detectedProducts.length > 0 && (
                        <div className="flex items-center gap-2 flex-wrap">
                          <Label className="text-sm font-medium">Detected Products:</Label>
                          {detectedProducts.map((prod) => (
                            <Badge key={prod} variant="outline">{prod}</Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>উপরে মেসেজ লিখে "AI উত্তর তৈরি করুন" বাটনে ক্লিক করুন</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Test Examples */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">দ্রুত টেস্ট করুন</CardTitle>
                <CardDescription>এই উদাহরণগুলো ক্লিক করে টেস্ট করুন</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {[
                    "T-Shirt এর দাম কত?",
                    "আমি ২টা পণ্য অর্ডার করতে চাই",
                    "ডেলিভারি কত দিনে হবে?",
                    "কি কি পণ্য আছে?",
                  ].map((example) => (
                    <Button
                      key={example}
                      variant="outline"
                      className="w-full justify-start text-left"
                      onClick={() => setTestMessage(example)}
                    >
                      <MessageCircle className="h-4 w-4 mr-2 flex-shrink-0" />
                      <span className="truncate">{example}</span>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
