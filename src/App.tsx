import { useEffect, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { NavPanel, NavTrigger } from "@/components/NavPanel";
import { trackPageView } from "@/lib/analytics";
import { LanguageProvider } from "@/i18n";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import Index from "./pages/Index";
import Admin from "./pages/Admin";
import RichestPeople from "./pages/RichestPeople";
import NotFound from "./pages/NotFound";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    trackPageView(pathname + hash);
    if (hash) return; // let deep links (#candidate-slug) control scroll position
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
};


const queryClient = new QueryClient();

const App = () => {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <LanguageSwitcher className="absolute top-2 right-2 z-30" />
          <NavTrigger onOpen={() => setNavOpen(true)} />
          <NavPanel isOpen={navOpen} onClose={() => setNavOpen(false)} />

          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/endorsements" element={<Navigate to="/" replace />} />
            <Route path="/press" element={<Navigate to="/" replace />} />
            <Route path="/richest-person-in-florida" element={<RichestPeople />} />
            <Route path="/billionaires-list" element={<RichestPeople variant="top26" showReasons={false} />} />
            <Route path="/admin" element={<Admin />} />


            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
};

export default App;
