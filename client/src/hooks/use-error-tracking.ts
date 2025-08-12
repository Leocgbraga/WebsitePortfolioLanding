import { useEffect, useCallback } from 'react';
import { logger } from "@shared/logger";

interface ErrorTrackingOptions {
  component: string;
  trackUnhandledErrors?: boolean;
  trackPromiseRejections?: boolean;
  trackResourceErrors?: boolean;
}

export function useErrorTracking(options: ErrorTrackingOptions) {
  const { component, trackUnhandledErrors = true, trackPromiseRejections = true, trackResourceErrors = true } = options;

  const logError = useCallback((error: Error, context?: Record<string, any>) => {
    logger.error(component, 'Component error occurred', error, {
      ...context,
      timestamp: new Date().toISOString(),
      url: window.location.href,
      userAgent: navigator.userAgent
    });
  }, [component]);

  const logWarning = useCallback((message: string, context?: Record<string, any>) => {
    logger.warn(component, message, {
      ...context,
      timestamp: new Date().toISOString(),
      url: window.location.href
    });
  }, [component]);

  const logInfo = useCallback((message: string, context?: Record<string, any>) => {
    logger.info(component, message, {
      ...context,
      timestamp: new Date().toISOString()
    });
  }, [component]);

  const logDebug = useCallback((message: string, context?: Record<string, any>) => {
    logger.debug(component, message, {
      ...context,
      timestamp: new Date().toISOString()
    });
  }, [component]);

  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      if (trackUnhandledErrors) {
        logError(new Error(event.message), {
          type: 'unhandled-error',
          filename: event.filename,
          lineno: event.lineno,
          colno: event.colno
        });
      }
    };

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      if (trackPromiseRejections) {
        const error = event.reason instanceof Error 
          ? event.reason 
          : new Error(String(event.reason));
        
        logError(error, {
          type: 'unhandled-promise-rejection',
          reason: event.reason
        });
      }
    };

    const handleResourceError = (event: Event) => {
      if (trackResourceErrors && event.target) {
        const target = event.target as HTMLElement;
        logWarning('Resource loading failed', {
          type: 'resource-error',
          tagName: target.tagName,
          src: (target as any).src || (target as any).href,
          id: target.id,
          className: target.className
        });
      }
    };

    if (trackUnhandledErrors) {
      window.addEventListener('error', handleError);
    }
    
    if (trackPromiseRejections) {
      window.addEventListener('unhandledrejection', handleUnhandledRejection);
    }
    
    if (trackResourceErrors) {
      document.addEventListener('error', handleResourceError, true);
    }

    return () => {
      window.removeEventListener('error', handleError);
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
      document.removeEventListener('error', handleResourceError, true);
    };
  }, [trackUnhandledErrors, trackPromiseRejections, trackResourceErrors, logError, logWarning]);

  return {
    logError,
    logWarning,
    logInfo,
    logDebug
  };
}