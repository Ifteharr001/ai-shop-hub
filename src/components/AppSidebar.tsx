import { useState } from "react"
import { NavLink, useLocation } from "react-router-dom"
import {
  Home,
  MessageSquare,
  ShoppingBag,
  Bell,
  Settings,
  CreditCard,
  Plus,
  Send,
  TestTube,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  FileText,
  Truck,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import userAvatar from "@/assets/user-avatar.jpg"

const mainNavItems = [
  { title: "Dashboard", url: "/", icon: Home },
  { title: "Conversations", url: "/conversations", icon: MessageSquare, badge: 5 },
  { title: "Send Form", url: "/send-form", icon: FileText },
  { title: "Orders", url: "/orders", icon: ShoppingBag },
  { title: "Delivery Integration", url: "/delivery", icon: Truck },
  { title: "Payment Reminders", url: "/payments", icon: Bell },
  { title: "Settings", url: "/settings", icon: Settings },
  { title: "Subscription & Billing", url: "/billing", icon: CreditCard },
]

const quickActions = [
  { title: "Add Product", url: "/add-product", icon: Plus },
  { title: "Send Broadcast", url: "/broadcast", icon: Send },
  { title: "Test AI Reply", url: "/test-ai-reply", icon: TestTube },
  { title: "AI Order Collection", url: "/conversations-ai", icon: MessageSquare },
]

export function AppSidebar() {
  const { state, toggleSidebar } = useSidebar()
  const location = useLocation()
  const currentPath = location.pathname
  const collapsed = state === "collapsed"

  const isActive = (path: string) => currentPath === path
  const getNavClasses = (path: string) =>
    isActive(path) 
      ? "btn-sidebar-active" 
      : "btn-sidebar"

  return (
    <Sidebar
      className={`${collapsed ? "w-16" : "w-72"} transition-all duration-300 bg-gradient-sidebar border-sidebar-border shadow-sidebar`}
      collapsible="icon"
    >
      {/* Header with User Profile */}
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 ring-2 ring-sidebar-accent/20">
            <AvatarImage src={userAvatar} alt="User Avatar" />
            <AvatarFallback className="bg-sidebar-accent text-white font-medium">
              RS
            </AvatarFallback>
          </Avatar>
          
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-white truncate">
                Rahat's Shop
              </h3>
              <p className="text-xs text-sidebar-muted">
                ID: #12345 (Starter Plan)
              </p>
            </div>
          )}
          
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleSidebar}
            className="h-8 w-8 p-0 text-sidebar-foreground hover:bg-white/10 hover:text-white"
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </Button>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-4 py-6 space-y-8">
        {/* Main Navigation */}
        <div>
          {!collapsed && (
            <h4 className="text-xs font-medium text-sidebar-muted uppercase tracking-wider mb-3">
              Main
            </h4>
          )}
          <SidebarMenu className="space-y-1">
            {mainNavItems.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild className="p-0">
                  <NavLink to={item.url} className={getNavClasses(item.url)}>
                    <item.icon className="h-4 w-4 shrink-0" />
                    {!collapsed && <span className="flex-1 text-left">{item.title}</span>}
                    {!collapsed && item.badge && (
                      <Badge variant="notification" className="ml-auto">
                        {item.badge}
                      </Badge>
                    )}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </div>

        {/* Quick Actions */}
        <div>
          {!collapsed && (
            <h4 className="text-xs font-medium text-sidebar-muted uppercase tracking-wider mb-3">
              Quick Actions
            </h4>
          )}
          <div className="space-y-2">
            {quickActions.map((action) => (
              <NavLink
                key={action.title}
                to={action.url}
                className="btn-quick-action w-full"
              >
                <action.icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span>{action.title}</span>}
              </NavLink>
            ))}
          </div>
        </div>
      </SidebarContent>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border mt-auto">
        <button className="btn-sidebar w-full group hover:bg-destructive/20 hover:text-destructive">
          <LogOut className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Log Out</span>}
        </button>
      </div>
    </Sidebar>
  )
}