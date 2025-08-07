import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { LoadingPage } from "@/components/ui/loading-page";
import { SEOHead } from "@/components/ui/seo-head";
import { PerformanceOptimizer } from "@/components/sections/PerformanceOptimizer";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import AboutUs from "@/pages/AboutUs";
import Projects from "@/pages/Projects";
import Team from "@/pages/Team";
import Features from "@/pages/Features";
import WorkProcess from "@/pages/WorkProcess";
import PageIntegration from "@/pages/PageIntegration";
import ComingSoon from "@/pages/ComingSoon";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import Blog from "@/pages/Blog";
import Contact from "@/pages/Contact";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about-us" component={AboutUs} />
      <Route path="/projects" component={Projects} />
      <Route path="/team" component={Team} />
      <Route path="/features" component={Features} />
      <Route path="/work-process" component={WorkProcess} />
      <Route path="/page-integration" component={PageIntegration} />
      <Route path="/coming-soon" component={ComingSoon} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/blog" component={Blog} />
      <Route path="/contact" component={Contact} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="mit-programmer-theme">
        <TooltipProvider>
          <LoadingPage>
            <SEOHead />
            <PerformanceOptimizer />
            <Toaster />
            <Router />
          </LoadingPage>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
