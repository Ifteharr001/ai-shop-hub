import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { 
  MessageSquare, 
  Zap, 
  FileText, 
  Send, 
  Facebook, 
  Instagram, 
  MessageCircle,
  CheckCircle,
  Star,
  ArrowRight,
  Play,
  Menu,
  X
} from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useState } from "react"

const Index = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    {
      icon: Zap,
      title: "Auto-Reply 24/7",
      description: "Never miss a message with AI-powered automatic responses that work around the clock."
    },
    {
      icon: FileText,
      title: "Order Form & Payment Tracking",
      description: "Send custom forms and track payments seamlessly in one dashboard."
    },
    {
      icon: MessageCircle,
      title: "Payment Reminder",
      description: "Automatically remind customers about pending payments to increase revenue."
    },
    {
      icon: Send,
      title: "Broadcast Messages",
      description: "Send promotional messages to all customers with one click across all platforms."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Ahmed",
      role: "Small Business Owner",
      content: "This platform saved me hours every day. I can now manage all my customer chats in one place!",
      avatar: "SA"
    },
    {
      name: "Karim Hassan",
      role: "E-commerce Store Owner",
      content: "The auto-reply feature helped me convert more customers even when I'm sleeping. Highly recommended!",
      avatar: "KH"
    },
    {
      name: "Fatima Khan",
      role: "Online Retailer",
      content: "Payment tracking and reminders increased my collection rate by 40%. Game changer!",
      avatar: "FK"
    }
  ];

  const faqs = [
    {
      question: "Do I need to share my Facebook password?",
      answer: "No! We use official Facebook and Instagram APIs. You simply connect your account through secure OAuth - we never see your password."
    },
    {
      question: "Can I cancel anytime?",
      answer: "Yes, absolutely. You can cancel your subscription at any time with no hidden fees or commitments."
    },
    {
      question: "Which messaging platforms are supported?",
      answer: "We currently support Facebook Messenger, Instagram DMs, and WhatsApp Business. More platforms coming soon!"
    },
    {
      question: "Is there a free trial?",
      answer: "Yes! We offer a 14-day free trial on all plans. No credit card required to start."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header / Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <nav className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-foreground">ChatHub AI</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
            <a href="#demo" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Demo</a>
            <a href="#contact" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Contact</a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" onClick={() => navigate("/conversations")}>Login</Button>
            <Button onClick={() => navigate("/conversations")}>Sign Up Free</Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-background p-4 space-y-3">
            <a href="#features" className="block text-sm font-medium text-muted-foreground hover:text-foreground">Features</a>
            <a href="#pricing" className="block text-sm font-medium text-muted-foreground hover:text-foreground">Pricing</a>
            <a href="#demo" className="block text-sm font-medium text-muted-foreground hover:text-foreground">Demo</a>
            <a href="#contact" className="block text-sm font-medium text-muted-foreground hover:text-foreground">Contact</a>
            <div className="flex flex-col gap-2 pt-3">
              <Button variant="ghost" className="w-full" onClick={() => navigate("/conversations")}>Login</Button>
              <Button className="w-full" onClick={() => navigate("/conversations")}>Sign Up Free</Button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="container px-4 py-20 md:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <Badge variant="secondary" className="w-fit">AI-Powered Platform</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
              Never miss a customer message again 🚀
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
              All your Messenger, WhatsApp & Instagram conversations in one smart dashboard.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={() => navigate("/conversations")}>
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" id="demo">
                <Play className="mr-2 h-4 w-4" />
                Watch Demo
              </Button>
            </div>
            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-success" />
                <span className="text-sm text-muted-foreground">14-day free trial</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-success" />
                <span className="text-sm text-muted-foreground">No credit card required</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl rounded-full"></div>
            <Card className="relative shadow-lg">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                    <Facebook className="h-8 w-8 text-primary" />
                    <div>
                      <p className="font-medium">Facebook Messenger</p>
                      <p className="text-sm text-muted-foreground">Connected</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                    <Instagram className="h-8 w-8 text-primary" />
                    <div>
                      <p className="font-medium">Instagram DM</p>
                      <p className="text-sm text-muted-foreground">Connected</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                    <MessageCircle className="h-8 w-8 text-primary" />
                    <div>
                      <p className="font-medium">WhatsApp Business</p>
                      <p className="text-sm text-muted-foreground">Connected</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-muted/30 py-20">
        <div className="container px-4">
          <div className="text-center space-y-4 mb-12">
            <Badge variant="secondary">Features</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Everything you need to grow</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Powerful features designed to help you manage customer conversations and boost sales.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border shadow-sm hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container px-4">
          <div className="text-center space-y-4 mb-12">
            <Badge variant="secondary">Simple Process</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">How it works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get started in minutes and start managing conversations like a pro.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto">
                1
              </div>
              <h3 className="text-xl font-semibold">Connect Your Accounts</h3>
              <p className="text-muted-foreground">
                Securely link your Facebook, Instagram, and WhatsApp accounts in seconds.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto">
                2
              </div>
              <h3 className="text-xl font-semibold">Manage Chats & Orders</h3>
              <p className="text-muted-foreground">
                Handle all conversations from one unified dashboard with smart automation.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto">
                3
              </div>
              <h3 className="text-xl font-semibold">Grow Sales Automatically</h3>
              <p className="text-muted-foreground">
                Use AI-powered tools to convert more leads and increase revenue effortlessly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-muted/30 py-20">
        <div className="container px-4">
          <div className="text-center space-y-4 mb-12">
            <Badge variant="secondary">Pricing</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Simple & Affordable Plans</h2>
            <p className="text-lg text-muted-foreground">
              Choose the perfect plan for your business needs.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-2 shadow-sm hover:shadow-lg transition-all">
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl mb-2">Starter</CardTitle>
                <div className="text-4xl font-bold text-foreground">৳999<span className="text-lg text-muted-foreground font-normal">/month</span></div>
                <CardDescription className="text-base pt-2">Perfect for small businesses</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-success" />
                    <span>100 conversations/month</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-success" />
                    <span>All messaging platforms</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-success" />
                    <span>Auto-reply feature</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-success" />
                    <span>Basic analytics</span>
                  </li>
                </ul>
                <Button className="w-full mt-6" variant="outline" onClick={() => navigate("/conversations")}>
                  Start Free Trial
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary shadow-lg hover:shadow-xl transition-all relative">
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">Most Popular</Badge>
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl mb-2">Pro</CardTitle>
                <div className="text-4xl font-bold text-foreground">৳2,999<span className="text-lg text-muted-foreground font-normal">/month</span></div>
                <CardDescription className="text-base pt-2">For growing businesses</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-success" />
                    <span className="font-medium">Unlimited conversations</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-success" />
                    <span>All messaging platforms</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-success" />
                    <span>Advanced AI automation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-success" />
                    <span>Priority support</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-success" />
                    <span>Advanced analytics & reports</span>
                  </li>
                </ul>
                <Button className="w-full mt-6" onClick={() => navigate("/conversations")}>
                  Start Free Trial
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container px-4">
          <div className="text-center space-y-4 mb-12">
            <Badge variant="secondary">Testimonials</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Loved by business owners</h2>
            <p className="text-lg text-muted-foreground">
              See what our customers have to say about us.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border shadow-sm">
                <CardHeader>
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic">"{testimonial.content}"</p>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-muted/30 py-20">
        <div className="container px-4">
          <div className="text-center space-y-4 mb-12">
            <Badge variant="secondary">FAQ</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about the platform.
            </p>
          </div>
          <Accordion type="single" collapsible className="max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20">
        <div className="container px-4">
          <Card className="bg-gradient-primary border-0 text-primary-foreground shadow-xl">
            <CardContent className="p-12 text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">Ready to grow your sales?</h2>
              <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
                Join thousands of businesses using ChatHub AI to manage customer conversations and boost revenue.
              </p>
              <Button 
                size="lg" 
                variant="secondary"
                onClick={() => navigate("/conversations")}
                className="bg-background text-foreground hover:bg-background/90"
              >
                Create Your Free Account
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t bg-muted/30 py-12">
        <div className="container px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-primary" />
                <span className="font-bold">ChatHub AI</span>
              </div>
              <p className="text-sm text-muted-foreground">
                AI-powered customer conversation management platform.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a></li>
                <li><a href="#demo" className="hover:text-foreground transition-colors">Demo</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#contact" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 ChatHub AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
