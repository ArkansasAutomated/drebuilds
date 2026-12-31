import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ScrollToTop } from "@/components/ScrollToTop";
import { toast } from "@/hooks/use-toast";
import { captureUtmFromUrl } from "@/lib/attribution";
import Index from "./pages/Index";
import Audit from "./pages/Audit";
import Auth from "./pages/Auth";
import Admin from "./pages/Admin";
import Vault from "./pages/Vault";
import NotFound from "./pages/NotFound";
import SeoLanding from "./pages/SeoLanding";
import BlogIndex from "./pages/BlogIndex";
import BlogPost from "./pages/BlogPost";
import About from "./pages/About";
import Partnership from "./pages/Partnership";
import Quiz from "./pages/Quiz";
import IndustryLanding from "./pages/IndustryLanding";
import Products from "./pages/Products";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 30 * 1000, // 30 seconds default
    },
    mutations: {
      onError: (error) => {
        console.error("Mutation error:", error);
        toast({
          title: "Error",
          description: error instanceof Error ? error.message : "An unexpected error occurred",
          variant: "destructive",
        });
      },
    },
  },
});

const App = () => {
  // Capture UTM params on first render. First-touch attribution
  // means we only persist what we see on this load — subsequent
  // SPA navigations don't clobber the original UTM, but they
  // don't add a new one either (intentional: the *first* referrer
  // is what we attribute the lead to).
  captureUtmFromUrl();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/audit" element={<Audit />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/about" element={<About />} />
            <Route path="/partnership" element={<Partnership />} />
            <Route path="/products" element={<Products />} />
            <Route path="/blog" element={<BlogIndex />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/arkansas/:slug" element={<SeoLanding type="location" />} />
            <Route path="/services/:slug" element={<SeoLanding type="service" />} />
            <Route path="/industries/:slug" element={<IndustryLanding />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/vault" element={<Vault />} />
            <Route path="/admin" element={<Admin />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
