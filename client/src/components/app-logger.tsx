import { useEffect } from 'react';
import { useErrorTracking } from '@/hooks/use-error-tracking';
import { usePerformanceTracking } from '@/hooks/use-performance-tracking';
import { logger } from '@shared/logger';

/**
 * App-level logging component that tracks global application events
 * This component should be mounted once at the app root level
 */
export function AppLogger() {
  const { logError, logWarning, logInfo } = useErrorTracking({
    component: 'AppLogger',
    trackUnhandledErrors: true,
    trackPromiseRejections: true,
    trackResourceErrors: true
  });

  const { trackInteraction } = usePerformanceTracking({
    component: 'AppLogger',
    trackUserInteractions: true,
    trackNetworkRequests: true
  });

  useEffect(() => {
    // Track app initialization
    logInfo('Application fully initialized', {
      timestamp: new Date().toISOString(),
      initialUrl: window.location.href,
      referrer: document.referrer || 'direct',
      screenResolution: `${screen.width}x${screen.height}`,
      viewportSize: `${window.innerWidth}x${window.innerHeight}`,
      colorDepth: screen.colorDepth,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      language: navigator.language,
      cookieEnabled: navigator.cookieEnabled,
      onlineStatus: navigator.onLine
    });

    // Track network status changes
    const handleOnline = () => {
      logInfo('Network connection restored', {
        timestamp: new Date().toISOString(),
        connectionType: (navigator as any).connection?.effectiveType || 'unknown'
      });
    };

    const handleOffline = () => {
      logWarning('Network connection lost', {
        timestamp: new Date().toISOString()
      });
    };

    // Track window resize for responsive debugging
    const handleResize = () => {
      logInfo('Window resized', {
        newSize: `${window.innerWidth}x${window.innerHeight}`,
        timestamp: new Date().toISOString()
      });
    };

    // Track focus/blur for user engagement
    const handleFocus = () => {
      logInfo('Application gained focus', {
        timestamp: new Date().toISOString()
      });
    };

    const handleBlur = () => {
      logInfo('Application lost focus', {
        timestamp: new Date().toISOString()
      });
    };

    // Track scroll events for user engagement (throttled)
    let scrollTimeout: NodeJS.Timeout;
    const handleScroll = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        const scrollPercent = Math.round(
          (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
        );
        
        // Only log significant scroll events
        if (scrollPercent % 25 === 0 || scrollPercent > 90) {
          trackInteraction('scroll', {
            scrollPercent,
            scrollY: window.scrollY,
            documentHeight: document.documentElement.scrollHeight
          });
        }
      }, 1000);
    };

    // Track clicks for user interaction patterns
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target) {
        trackInteraction('click', {
          tagName: target.tagName,
          className: target.className,
          id: target.id,
          textContent: target.textContent?.substring(0, 50) || '',
          coordinates: { x: event.clientX, y: event.clientY }
        });
      }
    };

    // Add event listeners
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('resize', handleResize);
    window.addEventListener('focus', handleFocus);
    window.addEventListener('blur', handleBlur);
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('click', handleClick);

    // Track initial network status
    if (!navigator.onLine) {
      logWarning('Application started while offline', {
        timestamp: new Date().toISOString()
      });
    }

    // Cleanup function
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('click', handleClick);
      clearTimeout(scrollTimeout);
      
      logInfo('App logger cleanup completed', {
        timestamp: new Date().toISOString()
      });
    };
  }, [logInfo, logWarning, trackInteraction]);

  // Track browser compatibility issues
  useEffect(() => {
    const checkBrowserSupport = () => {
      const features = {
        intersectionObserver: 'IntersectionObserver' in window,
        performanceObserver: 'PerformanceObserver' in window,
        webGL: !!document.createElement('canvas').getContext('webgl'),
        localStorage: (() => {
          try {
            const test = 'test';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            return true;
          } catch {
            return false;
          }
        })(),
        sessionStorage: (() => {
          try {
            const test = 'test';
            sessionStorage.setItem(test, test);
            sessionStorage.removeItem(test);
            return true;
          } catch {
            return false;
          }
        })(),
        fetch: 'fetch' in window,
        promise: 'Promise' in window,
        asyncAwait: (async () => {})().constructor === Promise,
        arrowFunctions: (() => { try { eval('() => {}'); return true; } catch { return false; } })(),
        modules: 'import' in document.createElement('script')
      };

      const unsupportedFeatures = Object.entries(features)
        .filter(([, supported]) => !supported)
        .map(([feature]) => feature);

      if (unsupportedFeatures.length > 0) {
        logWarning('Browser compatibility issues detected', {
          unsupportedFeatures,
          userAgent: navigator.userAgent,
          allFeatures: features
        });
      } else {
        logInfo('Browser compatibility check passed', {
          supportedFeatures: Object.keys(features),
          userAgent: navigator.userAgent
        });
      }
    };

    checkBrowserSupport();
  }, [logInfo, logWarning]);

  // Track memory usage periodically (development only)
  useEffect(() => {
    if (process.env.NODE_ENV === 'development' && 'memory' in performance) {
      /* PERFORMANCE WARNING: Using setInterval for repeated operations can be inefficient. Consider using requestAnimationFrame for better performance if this involves DOM updates. */
      const memoryInterval = setInterval(() => {
        const memory = (performance as any).memory;
        if (memory) {
          const memoryUsage = {
            usedJSHeapSize: Math.round(memory.usedJSHeapSize / 1024 / 1024),
            totalJSHeapSize: Math.round(memory.totalJSHeapSize / 1024 / 1024),
            jsHeapSizeLimit: Math.round(memory.jsHeapSizeLimit / 1024 / 1024)
          };

          // Only log if memory usage is high
          if (memoryUsage.usedJSHeapSize > 50) { // 50MB threshold
            logWarning('High memory usage detected', {
              ...memoryUsage,
              timestamp: new Date().toISOString()
            });
          }
        }
      }, 30000); // Check every 30 seconds

      return () => clearInterval(memoryInterval);
    }
  }, [logWarning]);

  // This component renders nothing but provides global logging
  return null;
}