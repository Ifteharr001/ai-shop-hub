import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, ArrowDownRight, DollarSign, ShoppingCart, Users, TrendingUp, Download, ExternalLink, Lightbulb } from "lucide-react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

// Mock data for charts
const salesTrendData = [
  { day: "Mon", revenue: 4200 },
  { day: "Tue", revenue: 3800 },
  { day: "Wed", revenue: 5100 },
  { day: "Thu", revenue: 4600 },
  { day: "Fri", revenue: 6200 },
  { day: "Sat", revenue: 7800 },
  { day: "Sun", revenue: 5900 },
];

const topProductsData = [
  { product: "Product A", sales: 450 },
  { product: "Product B", sales: 380 },
  { product: "Product C", sales: 320 },
  { product: "Product D", sales: 280 },
  { product: "Product E", sales: 210 },
];

const orderSourcesData = [
  { name: "Website", value: 45, color: "hsl(var(--chart-1))" },
  { name: "Facebook", value: 30, color: "hsl(var(--chart-2))" },
  { name: "WhatsApp", value: 15, color: "hsl(var(--chart-3))" },
  { name: "Manual", value: 10, color: "hsl(var(--chart-4))" },
];

const kpiData = [
  {
    title: "Total Sales",
    value: "৳45,231",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
    bgColor: "bg-emerald-500/10",
    iconColor: "text-emerald-600",
  },
  {
    title: "Total Orders",
    value: "1,234",
    change: "+8.2%",
    trend: "up",
    icon: ShoppingCart,
    bgColor: "bg-blue-500/10",
    iconColor: "text-blue-600",
  },
  {
    title: "Active Customers",
    value: "892",
    change: "+5.4%",
    trend: "up",
    icon: Users,
    bgColor: "bg-purple-500/10",
    iconColor: "text-purple-600",
  },
  {
    title: "Conversion Rate",
    value: "3.2%",
    change: "-0.5%",
    trend: "down",
    icon: TrendingUp,
    bgColor: "bg-orange-500/10",
    iconColor: "text-orange-600",
  },
];

export default function Analytics() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">View Analytics</h1>
            <p className="text-muted-foreground">Track your business performance in real-time.</p>
          </div>
          
          {/* Date Filter */}
          <Select defaultValue="7days">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="7days">Last 7 Days</SelectItem>
              <SelectItem value="30days">Last 30 Days</SelectItem>
              <SelectItem value="custom">Custom Range</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* KPI Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {kpiData.map((kpi) => (
            <Card key={kpi.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
                <div className={`rounded-lg p-2 ${kpi.bgColor}`}>
                  <kpi.icon className={`h-4 w-4 ${kpi.iconColor}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpi.value}</div>
                <div className="flex items-center gap-1 text-xs">
                  {kpi.trend === "up" ? (
                    <ArrowUpRight className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4 text-red-600" />
                  )}
                  <span className={kpi.trend === "up" ? "text-emerald-600" : "text-red-600"}>
                    {kpi.change}
                  </span>
                  <span className="text-muted-foreground">vs last period</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Sales Trend Chart */}
          <Card className="col-span-full">
            <CardHeader>
              <CardTitle>Sales Trend</CardTitle>
              <CardDescription>Daily revenue performance over the last 7 days</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={salesTrendData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="day" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(var(--card))", 
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px"
                    }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--primary))" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Top Products Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Top Products</CardTitle>
              <CardDescription>Best-selling products this period</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={topProductsData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="product" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(var(--card))", 
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px"
                    }} 
                  />
                  <Bar dataKey="sales" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Order Sources Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Order Sources</CardTitle>
              <CardDescription>Distribution of orders by channel</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={orderSourcesData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="hsl(var(--primary))"
                    dataKey="value"
                  >
                    {orderSourcesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(var(--card))", 
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px"
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Comparison & Insights */}
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-primary" />
                Insights & Comparison
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                <div>
                  <p className="text-sm font-medium">Current Period</p>
                  <p className="text-2xl font-bold">৳45,231</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-muted-foreground">Previous Period</p>
                  <p className="text-2xl font-bold text-muted-foreground">৳40,205</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <Badge variant="default" className="mt-1">Top Product</Badge>
                  <p className="text-sm">Product A is your best seller with 450 units sold</p>
                </div>
                <div className="flex items-start gap-2">
                  <Badge variant="secondary" className="mt-1">Channel</Badge>
                  <p className="text-sm">Website leads with 45% of all orders</p>
                </div>
                <div className="flex items-start gap-2">
                  <Badge className="mt-1 bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20">AI Insight</Badge>
                  <p className="text-sm">Sales increased 15% compared to last week due to Facebook Ads campaign</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Customer Analytics */}
          <Card>
            <CardHeader>
              <CardTitle>Customer Analytics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Repeat Customers</span>
                  <span className="text-sm font-bold">65%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: "65%" }} />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">New Customers</span>
                  <span className="text-sm font-bold">35%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-secondary" style={{ width: "35%" }} />
                </div>
              </div>

              <div className="pt-2 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Avg Order Value</span>
                  <span className="font-semibold">৳850</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Customer LTV</span>
                  <span className="font-semibold">৳2,450</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Export Actions */}
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="font-medium">Export Analytics Report</p>
              <p className="text-sm text-muted-foreground">Download detailed insights and charts</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Export PDF
              </Button>
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Export Excel
              </Button>
              <Button>
                <ExternalLink className="mr-2 h-4 w-4" />
                Full Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
