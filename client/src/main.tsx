import React from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ErrorBoundary } from "@/components/error-boundary";
import { logger } from "@shared/logger";
import App from "./App";
import "./index.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 3,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      onError: (error) => {
        logger.error('QueryClient', 'Query failed', error as Error, {
          queryKey: 'unknown', // Would need context to get actual key
          retryCount: 'unknown'
        });
      },
    },
    mutations: {
      retry: 1,
      onError: (error) => {
        logger.error('QueryClient', 'Mutation failed', error as Error, {
          mutationKey: 'unknown' // Would need context to get actual key
        });
      },
    },
  },
});

// Enhanced performance monitoring
if (typeof window !== 'undefined' && 'performance' in window) {
  // Track app initialization
  logger.info('App', 'Application initializing', {
    userAgent: navigator.userAgent,
    viewport: {
      width: window.innerWidth,
      height: window.innerHeight
    },
    timestamp: new Date().toISOString(),
    url: window.location.href
  });

  window.addEventListener('load', () => {
    const perfData = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    if (perfData) {
      const performanceMetrics = {
        domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
        loadComplete: perfData.loadEventEnd - perfData.loadEventStart,
        totalTime: perfData.loadEventEnd - perfData.fetchStart,
        domInteractive: perfData.domInteractive - perfData.fetchStart,
        firstPaint: 0,
        firstContentfulPaint: 0
      };

      // Get paint timings if available
      const paintEntries = performance.getEntriesByType('paint');
      paintEntries.forEach((entry) => {
        if (entry.name === 'first-paint') {
          performanceMetrics.firstPaint = Math.round(entry.startTime);
        } else if (entry.name === 'first-contentful-paint') {
          performanceMetrics.firstContentfulPaint = Math.round(entry.startTime);
        }
      });

      console.log('Page Load Performance:', performanceMetrics);
      
      logger.info('App', 'Page load performance measured', {
        type: 'performance-metrics',
        ...performanceMetrics,
        navigationType: perfData.type,
        redirectCount: perfData.redirectCount
      });

      // Log slow page loads
      if (performanceMetrics.totalTime > 3000) {
        logger.warn('App', 'Slow page load detected', {
          type: 'performance-warning',
          totalTime: performanceMetrics.totalTime,
          threshold: 3000
        });
      }
    }
  });

  // Track unload events
  window.addEventListener('beforeunload', () => {
    logger.info('App', 'User leaving page', {
      timeOnPage: performance.now(),
      url: window.location.href
    });
  });

  // Track visibility changes
  document.addEventListener('visibilitychange', () => {
    logger.info('App', `Page visibility: ${document.visibilityState}`, {
      timestamp: new Date().toISOString(),
      hidden: document.hidden
    });
  });
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <App />
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  </React.StrictMode>
);
