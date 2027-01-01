import { useState, useEffect, lazy, Suspense } from "react";
import { LazyMotion, domAnimation } from "framer-motion";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { PageTransition } from "./components/layout/PageTransition";
import { NebulaFilm } from "./components/hero/nebula-film";
import { Navbar, PersistentNavContext } from "./components/layout/Navbar";
import { ParallaxStarfield } from "./components/effects/ParallaxStarfield";
import { BackgroundFX } from "./components/background/BackgroundFX";
import { ErrorBoundary } from "./components/layout/ErrorBoundary";

// 🚀 Optimizer: Lazy load heavy concierge widget to reduce initial bundle size
// This prevents Radix UI Dialog, ScrollArea, and Tooltip subtrees from blocking the main thread during FCP.
const FloatingConciergeButton = lazy(() =>
  import("./components/ai-tools/FloatingConciergeButton").then((module) => ({
    default: module.FloatingConciergeButton,
  }))
);

// Sleek skeleton fallback to prevent CLS while the concierge chunk loads
const ConciergeSkeleton = () => (
  <div className="concierge-dock">
    <div className="h-14 w-14 rounded-full bg-secondary/20  border border-cyan/30 shadow-[0_0_15px_hsl(var(--cyan-hsl)/0.2)]" />
  </div>
);
import { LoadingScreen } from "./components/loading/LoadingScreen";
import { PageLoader } from "./components/loading/PageLoader";

const Index = lazy(() => import("./pages/Index"));
const Services = lazy(() => import("./pages/Services"));
const Work = lazy(() => import("./pages/Work"));
const EventPlanningGuide = lazy(() => import("./pages/ai/EventPlanningGuide"));
const Companies = lazy(() => import("./pages/Companies"));
const CompanyDetail = lazy(() => import("./pages/CompanyDetail"));
const Contact = lazy(() => import("./pages/Contact"));
const Status = lazy(() => import("./pages/Status"));
const NotFound = lazy(() => import("./pages/NotFound"));
const About = lazy(() => import("./pages/About"));
const Showcase = lazy(() => import("./pages/Showcase"));
const Downloads = lazy(() => import("./pages/Downloads"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const CookiePolicy = lazy(() => import("./pages/CookiePolicy"));
const Auth = lazy(() => import("./pages/Auth"));
const Admin = lazy(() => import("./pages/Admin"));

// Expertise pages
const Expertise = lazy(() => import("./pages/expertise"));
const EventsManagement = lazy(() => import("./pages/expertise/EventsManagement"));
const Marketing = lazy(() => import("./pages/expertise/Marketing"));
const Sales = lazy(() => import("./pages/expertise/Sales"));
const Development = lazy(() => import("./pages/expertise/Development"));
const BusinessGrowth = lazy(() => import("./pages/expertise/BusinessGrowth"));
const Mentorship = lazy(() => import("./pages/expertise/Mentorship"));

// AI pages
const AI = lazy(() => import("./pages/ai"));
const EventPulse = lazy(() => import("./pages/ai/EventPulse"));
const LynkieSky = lazy(() => import("./pages/ai/LynkieSky"));
const NeuroLogix = lazy(() => import("./pages/ai/NeuroLogix"));
const CustomModels = lazy(() => import("./pages/ai/CustomModels"));
const LabGalaxy = lazy(() => import("./pages/lab/LabGalaxy").then(module => ({ default: module.LabGalaxy })));
const LabStar = lazy(() => import("./pages/lab/LabStar").then(module => ({ default: module.LabStar })));
const LabWorkshop = lazy(() => import("./pages/lab/LabWorkshop").then(module => ({ default: module.LabWorkshop })));

const queryClient = new QueryClient();

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const minimumVisibleTimeMs = 1400;
    const initStartedAt = Date.now();
    let timer: number | undefined;

    const finishLoadingSequence = () => {
      const elapsedTime = Date.now() - initStartedAt;
      const remainingTime = Math.max(minimumVisibleTimeMs - elapsedTime, 0);

      timer = window.setTimeout(() => {
        setIsLoading(false);
      }, remainingTime);
    };

    if (document.readyState === "complete") {
      finishLoadingSequence();
    } else {
      window.addEventListener("load", finishLoadingSequence, { once: true });
    }

    return () => {
      if (timer) {
        window.clearTimeout(timer);
      }
      window.removeEventListener("load", finishLoadingSequence);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LazyMotion features={domAnimation}>
        <LoadingScreen isLoading={isLoading} />
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <NebulaFilm />
          <BackgroundFX />
          <ParallaxStarfield />
          <Navbar />
          <PersistentNavContext.Provider value={true}>
          <PageTransition>{(location) => (
            <div className="relative z-10">
            <ErrorBoundary>
            <Suspense fallback={<PageLoader />}>
              <Routes location={location}>
                <Route path="/" element={<Index />} />
                <Route path="/services" element={<Services />} />
                <Route path="/work" element={<Work />} />
                <Route path="/about" element={<About />} />

                {/* Expertise routes */}
                <Route path="/expertise" element={<Expertise />} />
                <Route path="/expertise/events-management" element={<EventsManagement />} />
                <Route path="/expertise/marketing" element={<Marketing />} />
                <Route path="/expertise/sales" element={<Sales />} />
                <Route path="/expertise/development" element={<Development />} />
                <Route path="/expertise/business-growth" element={<BusinessGrowth />} />
                <Route path="/expertise/mentorship" element={<Mentorship />} />

                {/* AI routes */}
                <Route path="/ai" element={<AI />} />
                <Route path="/ai/eventpulse" element={<EventPulse />} />
                <Route path="/ai/lynkie-sky" element={<LynkieSky />} />
                <Route path="/ai/neurologix" element={<NeuroLogix />} />
                <Route path="/ai/custom-models" element={<CustomModels />} />
                <Route path="/ai/event-planning-guide" element={<EventPlanningGuide />} />

                {/* Other routes */}
                <Route path="/showcase" element={<Showcase />} />
                <Route path="/downloads" element={<Downloads />} />
                <Route path="/companies" element={<Companies />} />
                <Route path="/companies/:slug" element={<CompanyDetail />} />
                <Route path="/contact" element={<Contact />} />

                {/* Legal pages */}
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/cookie-policy" element={<CookiePolicy />} />

                {/* Admin routes */}
                <Route path="/auth" element={<Auth />} />
                <Route path="/admin" element={<Admin />} />

                {import.meta.env.DEV && (
                  <Route path="/__status" element={<Status />} />
                )}
                <Route path="/lab" element={<LabGalaxy />} />
                <Route path="/lab/workshop" element={<LabWorkshop />} />
                <Route path="/lab/workshop/:slug" element={<LabStar isWorkshop />} />
                <Route path="/lab/:slug" element={<LabStar />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
            </ErrorBoundary>
            </div>
          )}</PageTransition>
          </PersistentNavContext.Provider>
          <ErrorBoundary>
            <Suspense fallback={<ConciergeSkeleton />}>
              <FloatingConciergeButton />
            </Suspense>
          </ErrorBoundary>
        </BrowserRouter>
      </LazyMotion>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
