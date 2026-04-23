import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import Pricing from "./pages/marketing/Pricing";
import Product from "./pages/marketing/Product";

import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import AdminLogin from "./pages/auth/AdminLogin";
import ForgotPassword from "./pages/auth/ForgotPassword";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminApis from "./pages/admin/AdminApis";
import AdminAnalytics from "./pages/admin/AdminAnalytics";
import AdminBilling from "./pages/admin/AdminBilling";
import AdminHealth from "./pages/admin/AdminHealth";
import AdminLogs from "./pages/admin/AdminLogs";

import OwnerDashboard from "./pages/owner/OwnerDashboard";
import OwnerApis from "./pages/owner/OwnerApis";
import OwnerKeys from "./pages/owner/OwnerKeys";
import OwnerAnalytics from "./pages/owner/OwnerAnalytics";
import OwnerBilling from "./pages/owner/OwnerBilling";
import OwnerSettings from "./pages/owner/OwnerSettings";

import ConsumerDashboard from "./pages/consumer/ConsumerDashboard";
import ConsumerKeys from "./pages/consumer/ConsumerKeys";
import ConsumerUsage from "./pages/consumer/ConsumerUsage";
import ConsumerBilling from "./pages/consumer/ConsumerBilling";
import ConsumerSettings from "./pages/consumer/ConsumerSettings";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/product" element={<Product />} />
          <Route path="/pricing" element={<Pricing />} />

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/apis" element={<AdminApis />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
          <Route path="/admin/billing" element={<AdminBilling />} />
          <Route path="/admin/health" element={<AdminHealth />} />
          <Route path="/admin/logs" element={<AdminLogs />} />

          <Route path="/owner" element={<OwnerDashboard />} />
          <Route path="/owner/apis" element={<OwnerApis />} />
          <Route path="/owner/keys" element={<OwnerKeys />} />
          <Route path="/owner/analytics" element={<OwnerAnalytics />} />
          <Route path="/owner/billing" element={<OwnerBilling />} />
          <Route path="/owner/settings" element={<OwnerSettings />} />

          <Route path="/consumer" element={<ConsumerDashboard />} />
          <Route path="/consumer/keys" element={<ConsumerKeys />} />
          <Route path="/consumer/usage" element={<ConsumerUsage />} />
          <Route path="/consumer/billing" element={<ConsumerBilling />} />
          <Route path="/consumer/settings" element={<ConsumerSettings />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
