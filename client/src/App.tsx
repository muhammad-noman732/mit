import { Router, Route, Switch } from "wouter";
import { useState, useEffect } from "react";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Home } from "./pages/Home";
import { AboutUs } from "./pages/AboutUs";
import { Projects } from "./pages/Projects";
import { Team } from "./pages/Team";
import { Features } from "./pages/Features";
import { WorkProcess } from "./pages/WorkProcess";
import { PageIntegration } from "./pages/PageIntegration";
import { ComingSoon } from "./pages/ComingSoon";
import { PrivacyPolicy } from "./pages/PrivacyPolicy";
import { Contact } from "./pages/Contact";
import { Blog } from "./pages/Blog";
import { NotFound } from "./pages/not-found";
import { Toaster } from "./components/ui/toaster";
import { LiveChat } from "./components/ui/live-chat";

// Theme provider
const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <div className="theme-provider">
      {children}
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col">
          <Header />
          <main className="flex-1">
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
              <Route path="/contact" component={Contact} />
              <Route path="/blog" component={Blog} />
              <Route component={NotFound} />
            </Switch>
          </main>
          <Footer />
          <LiveChat />
          <Toaster />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;