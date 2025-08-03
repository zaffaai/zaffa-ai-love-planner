
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Onboarding from "./pages/Onboarding";
import Explore from "./pages/Explore";
import VendorDetails from "./pages/VendorDetails";
import VendorDashboard from "./pages/VendorDashboard";
import Favorites from "./pages/Favorites";
import TodoList from "./pages/TodoList";
import Profile from "./pages/Profile";
import Services from "./pages/Services";
import Wishes from "./pages/Wishes";
import SharedWishlist from "./pages/SharedWishlist";
import Nour from "./pages/Nour";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/vendor/:id" element={<VendorDetails />} />
            <Route path="/vendor-dashboard" element={<VendorDashboard />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/wishes" element={<Wishes />} />
            <Route path="/wishlist/shared/:wishlistId" element={<SharedWishlist />} />
            <Route path="/nour" element={<Nour />} />
            <Route path="/todo" element={<TodoList />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/services" element={<Services />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
