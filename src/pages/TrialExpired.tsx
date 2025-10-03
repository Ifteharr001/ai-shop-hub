import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Clock, MessageSquare, Package, Bell, Send, Home, DollarSign, HelpCircle } from "lucide-react";

export default function TrialExpired() {
  const navigate = useNavigate();

  const missedFeatures = [
    {
      icon: MessageSquare,
      title: "Unlimited Conversations",
      description: "Handle unlimited customer chats across all platforms"
    },
    {
      icon: Package,
      title: "Order Management Dashboard",
      description: "Track and manage all orders in one place"
    },
    {
      icon: Bell,
      title: "Automated Payment Reminders",
      description: "Never miss a payment with smart reminders"
    },
    {
      icon: Send,
      title: "Broadcast Messaging",
      description: "Send bulk messages to your customer base"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary-light/5 to-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">ChatManager</span>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <button onClick={() => navigate("/")} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                <Home className="h-4 w-4 inline mr-1" />
                Home
              </button>
              <button onClick={() => navigate("/billing")} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                <DollarSign className="h-4 w-4 inline mr-1" />
                Pricing
              </button>
              <button className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                <HelpCircle className="h-4 w-4 inline mr-1" />
                Support
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-4xl mx-auto">
          {/* Warning Icon */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-warning/20 rounded-full blur-2xl"></div>
              <div className="relative bg-warning/10 p-6 rounded-full border-2 border-warning/30">
                <AlertTriangle className="h-16 w-16 text-warning" />
              </div>
            </div>
          </div>

          {/* Headline */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Your Free Trial Has Ended
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              To continue using ChatManager and keep growing your business, please upgrade your plan.
            </p>
          </div>

          {/* Trial Info Card */}
          <Card className="mb-8 border-warning/30 shadow-lg">
            <CardHeader className="bg-warning/5">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-warning" />
                  <CardTitle className="text-xl">Trial Summary</CardTitle>
                </div>
                <Badge variant="destructive" className="bg-warning text-warning-foreground">
                  Free Trial
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Days Used</p>
                  <p className="text-2xl font-bold text-foreground">14/14</p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Conversations</p>
                  <p className="text-2xl font-bold text-foreground">100/100</p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Current Plan</p>
                  <p className="text-2xl font-bold text-warning">Free Trial</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              className="text-lg px-8 py-6 bg-primary hover:bg-primary-dark shadow-glow"
              onClick={() => navigate("/billing")}
            >
              Upgrade Now
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-6"
              onClick={() => navigate("/billing")}
            >
              See Pricing Plans
            </Button>
          </div>

          {/* Features You'll Miss */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-center text-foreground mb-8">
              Features You'll Miss Without Upgrading
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {missedFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card key={index} className="border-border/50 hover:border-primary/50 transition-colors">
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg mb-2">{feature.title}</CardTitle>
                          <CardDescription>{feature.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Urgency Message */}
          <Card className="bg-destructive/5 border-destructive/30">
            <CardContent className="pt-6 text-center">
              <p className="text-sm text-muted-foreground">
                ⚠️ Your account services are currently restricted. Upgrade now to restore full access and continue managing your customers seamlessly.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
