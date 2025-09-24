import { useState } from "react"
import { Check, Download, CreditCard, Calendar, Star, Zap, Crown } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/hooks/use-toast"

// Mock data
const currentPlan = {
  name: "Starter",
  price: "$29",
  period: "month",
  renewalDate: "December 15, 2024",
  features: [
    "500 messages/month",
    "2 WhatsApp numbers",
    "Basic automation",
    "Email support"
  ]
}

const plans = [
  {
    id: "starter",
    name: "Starter",
    monthlyPrice: 29,
    yearlyPrice: 290,
    features: [
      "500 messages/month",
      "2 WhatsApp numbers",
      "Basic automation",
      "Email support",
      "Message templates"
    ],
    popular: false,
    icon: Zap
  },
  {
    id: "pro",
    name: "Pro",
    monthlyPrice: 99,
    yearlyPrice: 990,
    features: [
      "5,000 messages/month",
      "10 WhatsApp numbers",
      "Advanced automation",
      "Priority support",
      "Custom templates",
      "Analytics dashboard",
      "API access"
    ],
    popular: true,
    icon: Star
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthlyPrice: 299,
    yearlyPrice: 2990,
    features: [
      "Unlimited messages",
      "Unlimited numbers",
      "Custom automation",
      "Dedicated support",
      "White-label solution",
      "Advanced analytics",
      "Full API access",
      "Custom integrations"
    ],
    popular: false,
    icon: Crown
  }
]

const billingHistory = [
  {
    id: "INV-2024-001",
    date: "Nov 15, 2024",
    amount: "$29.00",
    status: "paid",
    description: "Starter Plan - Monthly"
  },
  {
    id: "INV-2024-002",
    date: "Oct 15, 2024",
    amount: "$29.00",
    status: "paid",
    description: "Starter Plan - Monthly"
  },
  {
    id: "INV-2024-003",
    date: "Sep 15, 2024",
    amount: "$29.00",
    status: "paid",
    description: "Starter Plan - Monthly"
  },
  {
    id: "INV-2024-004",
    date: "Aug 15, 2024",
    amount: "$29.00",
    status: "pending",
    description: "Starter Plan - Monthly"
  }
]

const paymentMethod = {
  type: "Credit Card",
  last4: "4242",
  expiry: "12/27",
  brand: "Visa"
}

export default function Billing() {
  const [isYearly, setIsYearly] = useState(false)
  const { toast } = useToast()

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      paid: { variant: "default" as const, className: "bg-green-100 text-green-700 hover:bg-green-100" },
      pending: { variant: "secondary" as const, className: "bg-yellow-100 text-yellow-700 hover:bg-yellow-100" },
      failed: { variant: "destructive" as const, className: "bg-red-100 text-red-700 hover:bg-red-100" }
    }
    
    return statusConfig[status as keyof typeof statusConfig] || statusConfig.pending
  }

  const handleUpgrade = (planName: string) => {
    toast({
      title: "Plan Upgrade Initiated",
      description: `Upgrading to ${planName} plan...`,
    })
  }

  const handleUpdatePayment = () => {
    toast({
      title: "Payment Method Updated",
      description: "Your payment method has been successfully updated.",
    })
  }

  const totalSpentThisYear = "$348.00"

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      <div className="container mx-auto px-6 py-8 max-w-7xl">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            💳 Subscription & Billing
          </h1>
          <p className="text-muted-foreground text-lg">
            Manage your subscription, billing, and payment methods
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Current Subscription */}
            <Card className="rounded-2xl shadow-md hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-2xl">Current Subscription</CardTitle>
                <CardDescription>Your active plan and renewal information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{currentPlan.name} Plan</h3>
                    <p className="text-2xl font-bold text-primary">
                      {currentPlan.price}<span className="text-sm text-muted-foreground">/{currentPlan.period}</span>
                    </p>
                  </div>
                  <Badge variant="secondary" className="px-3 py-1">
                    Active
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-foreground mb-2">Features Included:</h4>
                    <ul className="space-y-1">
                      {currentPlan.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-muted-foreground">
                          <Check className="h-4 w-4 text-success mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-2">Next Renewal:</h4>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-2" />
                      {currentPlan.renewalDate}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Button className="flex-1 bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary rounded-xl">
                    Upgrade Plan
                  </Button>
                  <Button variant="outline" className="flex-1 text-destructive border-destructive hover:bg-destructive/10 rounded-xl">
                    Cancel Plan
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Available Plans */}
            <Card className="rounded-2xl shadow-md">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl">Available Plans</CardTitle>
                    <CardDescription>Choose the perfect plan for your business needs</CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm">Monthly</span>
                    <Switch
                      checked={isYearly}
                      onCheckedChange={setIsYearly}
                    />
                    <span className="text-sm">Yearly</span>
                    <Badge variant="secondary" className="ml-2">Save 20%</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {plans.map((plan) => {
                    const PlanIcon = plan.icon
                    const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice
                    const period = isYearly ? "year" : "month"
                    
                    return (
                      <div
                        key={plan.id}
                        className={`relative p-6 rounded-2xl border-2 transition-all duration-300 hover:scale-105 ${
                          plan.popular
                            ? "border-primary bg-gradient-to-br from-primary/5 to-primary/10"
                            : "border-border bg-card hover:border-primary/50"
                        }`}
                      >
                        {plan.popular && (
                          <Badge 
                            className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full"
                          >
                            Most Popular
                          </Badge>
                        )}
                        
                        <div className="text-center mb-6">
                          <PlanIcon className="h-8 w-8 mx-auto mb-3 text-primary" />
                          <h3 className="text-xl font-semibold text-foreground mb-2">{plan.name}</h3>
                          <div className="text-3xl font-bold text-foreground">
                            ${price}
                            <span className="text-sm text-muted-foreground font-normal">/{period}</span>
                          </div>
                        </div>

                        <ul className="space-y-3 mb-6">
                          {plan.features.map((feature, index) => (
                            <li key={index} className="flex items-center text-sm">
                              <Check className="h-4 w-4 text-success mr-3 shrink-0" />
                              <span className="text-foreground">{feature}</span>
                            </li>
                          ))}
                        </ul>

                        <Button
                          className={`w-full rounded-xl ${
                            plan.popular
                              ? "bg-primary hover:bg-primary-dark"
                              : "bg-secondary hover:bg-secondary/80 text-secondary-foreground"
                          }`}
                          onClick={() => handleUpgrade(plan.name)}
                        >
                          {plan.id === "starter" ? "Current Plan" : "Choose Plan"}
                        </Button>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Billing History */}
            <Card className="rounded-2xl shadow-md">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl">Billing History</CardTitle>
                    <CardDescription>
                      Total spent this year: <span className="font-semibold text-foreground">{totalSpentThisYear}</span>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Invoice ID</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {billingHistory.map((invoice) => {
                        const statusConfig = getStatusBadge(invoice.status)
                        return (
                          <TableRow key={invoice.id} className="hover:bg-muted/50">
                            <TableCell className="font-mono text-sm">{invoice.id}</TableCell>
                            <TableCell>{invoice.date}</TableCell>
                            <TableCell>{invoice.description}</TableCell>
                            <TableCell className="font-semibold">{invoice.amount}</TableCell>
                            <TableCell>
                              <Badge variant={statusConfig.variant} className={statusConfig.className}>
                                {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Button variant="ghost" size="sm" className="rounded-lg">
                                <Download className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Payment Method */}
            <Card className="rounded-2xl shadow-md">
              <CardHeader>
                <CardTitle className="text-xl">Payment Method</CardTitle>
                <CardDescription>Manage your payment information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center p-4 bg-gradient-to-r from-secondary to-secondary/50 rounded-xl">
                  <CreditCard className="h-8 w-8 text-primary mr-4" />
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{paymentMethod.brand} •••• {paymentMethod.last4}</p>
                    <p className="text-sm text-muted-foreground">Expires {paymentMethod.expiry}</p>
                  </div>
                </div>
                
                <Button 
                  variant="outline" 
                  className="w-full rounded-xl"
                  onClick={handleUpdatePayment}
                >
                  Update Payment Method
                </Button>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="rounded-2xl shadow-md">
              <CardHeader>
                <CardTitle className="text-xl">Usage Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Messages this month</span>
                  <span className="font-semibold">247 / 500</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Active numbers</span>
                  <span className="font-semibold">2 / 2</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Next billing</span>
                  <span className="font-semibold">15 days</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}