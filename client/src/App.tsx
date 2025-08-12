import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppLogger } from "@/components/app-logger";
import Home from "@/pages/home";
import NotFound from "@/pages/not-found";
import { useEffect } from "react";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  // Preload website iframes as soon as the app starts
  useEffect(() => {
    const websites = [
      "https://cute-flan-2a4d7b.netlify.app/",
      "https://ellaryandoula.com",
      "https://sacred-harbor-7s9hcqhq5z.replit.app",
      "https://aerocell.replit.app",
      "https://churchtemplate-2-simpler-7s9hcqhq5z.replit.app",
      "https://nai-wireless-landing-7s9hcqhq5z.replit.app",
      "https://www.playordraw.com"
    ];

    // Create hidden preload container immediately
    const preloadContainer = document.createElement('div');
    preloadContainer.style.position = 'absolute';
    preloadContainer.style.left = '-9999px';
    preloadContainer.style.top = '-9999px';
    preloadContainer.style.width = '1px';
    preloadContainer.style.height = '1px';
    preloadContainer.style.overflow = 'hidden';
    preloadContainer.style.pointerEvents = 'none';
    preloadContainer.setAttribute('id', 'iframe-preloader');
    document.body.appendChild(preloadContainer);

    // Start loading all iframes immediately
    websites.forEach((url, index) => {
      const iframe = document.createElement('iframe');
      iframe.src = url;
      iframe.style.width = '800px';
      iframe.style.height = '500px';
      iframe.style.border = 'none';
      iframe.loading = 'eager';
      iframe.setAttribute('id', `preload-${index}`);
      iframe.setAttribute('sandbox', 'allow-same-origin allow-scripts allow-forms allow-navigation allow-top-navigation');
      iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
      preloadContainer.appendChild(iframe);
    });

    return () => {
      const container = document.getElementById('iframe-preloader');
      if (container && document.body.contains(container)) {
        document.body.removeChild(container);
      }
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppLogger />
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
