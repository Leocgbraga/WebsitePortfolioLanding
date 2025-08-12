import { useEffect, useCallback, useRef } from 'react';
import { logger } from "@shared/logger";

interface PerformanceTrackingOptions {
  component: string;
  trackRenderTime?: boolean;
  trackUserInteractions?: boolean;
  trackNetworkRequests?: boolean;
}

export function usePerformanceTracking(options: PerformanceTrackingOptions) {
  const { component, trackRenderTime = true, trackUserInteractions = false, trackNetworkRequests = false } = options;
  const renderStartTime = useRef<number>();
  const interactionStartTime = useRef<number>();

  const markRenderStart = useCallback(() => {
    if (trackRenderTime) {
      renderStartTime.current = performance.now();
    }
  }, [trackRenderTime]);

  const markRenderEnd = useCallback((renderType: 'initial' | 'update' = 'update') => {
    if (trackRenderTime && renderStartTime.current) {
      const duration = performance.now() - renderStartTime.current;
      
      if (duration > 100) { // Only log slow renders
        logger.warn(component, `Slow ${renderType} render detected`, {
          type: 'performance-warning',
          renderType,
          duration: Math.round(duration),
          threshold: 100
        });
      } else {
        logger.debug(component, `${renderType} render completed`, {
          type: 'performance-info',
          renderType,
          duration: Math.round(duration)
        });
      }
      
      renderStartTime.current = undefined;
    }
  }, [trackRenderTime, component]);

  const trackInteraction = useCallback((interactionType: string, details?: Record<string, any>) => {
    if (trackUserInteractions) {
      interactionStartTime.current = performance.now();
      
      logger.info(component, `User interaction: ${interactionType}`, {
        type: 'user-interaction',
        interactionType,
        ...details,
        timestamp: new Date().toISOString()
      });
    }
  }, [trackUserInteractions, component]);

  const trackInteractionEnd = useCallback((interactionType: string) => {
    if (trackUserInteractions && interactionStartTime.current) {
      const duration = performance.now() - interactionStartTime.current;
      
      if (duration > 500) { // Log slow interactions
        logger.warn(component, `Slow interaction: ${interactionType}`, {
          type: 'performance-warning',
          interactionType,
          duration: Math.round(duration),
          threshold: 500
        });
      }
      
      interactionStartTime.current = undefined;
    }
  }, [trackUserInteractions, component]);

  const trackNetworkRequest = useCallback((url: string, method: string = 'GET', details?: Record<string, any>) => {
    if (trackNetworkRequests) {
      logger.info(component, `Network request: ${method} ${url}`, {
        type: 'network-request',
        url,
        method,
        ...details,
        timestamp: new Date().toISOString()
      });
    }
  }, [trackNetworkRequests, component]);

  // Track navigation timing on mount
  useEffect(() => {
    if (trackRenderTime) {
      markRenderStart();
      
      // Use setTimeout to track initial render completion
      setTimeout(() => {
        markRenderEnd('initial');
      }, 0);
    }
  }, [markRenderStart, markRenderEnd, trackRenderTime]);

  // Track Web Vitals if available
  useEffect(() => {
    if (typeof window !== 'undefined' && 'PerformanceObserver' in window) {
      try {
        // Track Largest Contentful Paint
        const lcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1];
          
          logger.info(component, 'LCP measurement', {
            type: 'web-vitals',
            metric: 'LCP',
            value: Math.round(lastEntry.startTime),
            element: (lastEntry as any).element?.tagName || 'unknown'
          });
        });
        
        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

        // Track Cumulative Layout Shift
        const clsObserver = new PerformanceObserver((list) => {
          let clsValue = 0;
          for (const entry of list.getEntries()) {
            if (!(entry as any).hadRecentInput) {
              clsValue += (entry as any).value;
            }
          }
          
          if (clsValue > 0.1) { // CLS threshold
            logger.warn(component, 'High CLS detected', {
              type: 'web-vitals',
              metric: 'CLS',
              value: clsValue,
              threshold: 0.1
            });
          }
        });
        
        clsObserver.observe({ entryTypes: ['layout-shift'] });

        return () => {
          lcpObserver.disconnect();
          clsObserver.disconnect();
        };
      } catch (error) {
        logger.debug(component, 'Performance observation not supported', { error: (error as Error).message });
      }
    }
  }, [component]);

  return {
    markRenderStart,
    markRenderEnd,
    trackInteraction,
    trackInteractionEnd,
    trackNetworkRequest
  };
}