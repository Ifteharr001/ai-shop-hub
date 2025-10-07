import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Signup from "./pages/Signup";
import Conversations from "./pages/Conversations";
import Orders from "./pages/Orders";
import Settings from "./pages/Settings";
import Billing from "./pages/Billing";
import PaymentReminders from "./pages/PaymentReminders";
import BroadcastMessages from "./pages/BroadcastMessages";
import AddProduct from "./pages/AddProduct";
import TestAutoReply from "./pages/TestAutoReply";
import TestAutoReplyNew from "./pages/TestAutoReplyNew";
import ConversationsNew from "./pages/ConversationsNew";
import ManageCustomers from "./pages/ManageCustomers";
import Analytics from "./pages/Analytics";
import SendForm from "./pages/SendForm";
import TrialExpired from "./pages/TrialExpired";
import OrderSummary from "./pages/OrderSummary";
import DeliveryIntegration from "./pages/DeliveryIntegration";
import NotFound from "./pages/NotFound";

const App = () => {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
      },
    },
  }));

  return (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/conversations" element={<Conversations />} />
          <Route path="/conversations-ai" element={<ConversationsNew />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/payments" element={<PaymentReminders />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/broadcast" element={<BroadcastMessages />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/test-auto-reply" element={<TestAutoReply />} />
          <Route path="/test-ai-reply" element={<TestAutoReplyNew />} />
          <Route path="/customers" element={<ManageCustomers />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/send-form" element={<SendForm />} />
          <Route path="/trial-expired" element={<TrialExpired />} />
          <Route path="/order-summary/:id?" element={<OrderSummary />} />
          <Route path="/delivery" element={<DeliveryIntegration />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  );
};

export default App;
