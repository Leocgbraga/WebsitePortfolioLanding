import { useReducer, useEffect, useCallback, useRef } from 'react';
import { logger } from "@shared/logger";

export interface Website {
  title: string;
  url: string;
  category: string;
}

interface CarouselState {
  currentIndex: number;
  isLoading: boolean;
  preloadedFrames: Set<number>;
  isPaused: boolean;
  loadingTimeouts: Map<number, NodeJS.Timeout>;
  autoAdvanceId: number | null;
}

type CarouselAction =
  | { type: 'SET_CURRENT_INDEX'; payload: number }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'ADD_PRELOADED_FRAME'; payload: number }
  | { type: 'SET_PAUSED'; payload: boolean }
  | { type: 'ADD_LOADING_TIMEOUT'; payload: { index: number; timeout: NodeJS.Timeout } }
  | { type: 'CLEAR_LOADING_TIMEOUT'; payload: number }
  | { type: 'SET_AUTO_ADVANCE_ID'; payload: number | null }
  | { type: 'RESET' };

const initialState: CarouselState = {
  currentIndex: 0,
  isLoading: false,
  preloadedFrames: new Set(),
  isPaused: false,
  loadingTimeouts: new Map(),
  autoAdvanceId: null,
};

function carouselReducer(state: CarouselState, action: CarouselAction): CarouselState {
  switch (action.type) {
    case 'SET_CURRENT_INDEX':
      return { ...state, currentIndex: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'ADD_PRELOADED_FRAME':
      return { 
        ...state, 
        preloadedFrames: new Set(state.preloadedFrames).add(action.payload) 
      };
    case 'SET_PAUSED':
      return { ...state, isPaused: action.payload };
    case 'ADD_LOADING_TIMEOUT':
      const newTimeouts = new Map(state.loadingTimeouts);
      newTimeouts.set(action.payload.index, action.payload.timeout);
      return { ...state, loadingTimeouts: newTimeouts };
    case 'CLEAR_LOADING_TIMEOUT':
      const clearedTimeouts = new Map(state.loadingTimeouts);
      const timeout = clearedTimeouts.get(action.payload);
      if (timeout) {
        clearTimeout(timeout);
        clearedTimeouts.delete(action.payload);
      }
      return { ...state, loadingTimeouts: clearedTimeouts };
    case 'SET_AUTO_ADVANCE_ID':
      return { ...state, autoAdvanceId: action.payload };
    case 'RESET':
      // Clear all timeouts before reset
      state.loadingTimeouts.forEach(timeout => clearTimeout(timeout));
      if (state.autoAdvanceId) {
        cancelAnimationFrame(state.autoAdvanceId);
      }
      return { ...initialState };
    default:
      return state;
  }
}

export interface UseCarouselOptions {
  websites: Website[];
  autoAdvanceInterval?: number;
  pauseDuration?: number;
  loadingTimeout?: number;
}

export interface UseCarouselReturn {
  currentIndex: number;
  isLoading: boolean;
  preloadedFrames: Set<number>;
  isPaused: boolean;
  nextSlide: () => void;
  prevSlide: () => void;
  goToSlide: (index: number) => void;
  handleIframeLoad: () => void;
  handleIframeError: () => void;
}

export const useCarousel = ({
  websites,
  autoAdvanceInterval = 8000,
  pauseDuration = 10000,
  loadingTimeout = 3000,
}: UseCarouselOptions): UseCarouselReturn => {
  const [state, dispatch] = useReducer(carouselReducer, initialState);
  const preloadedIframesRef = useRef<HTMLIFrameElement[]>([]);
  const lastAutoAdvanceTime = useRef<number>(0);
  const componentMountTime = useRef<number>(Date.now());

  // Cleanup function (removed from dependencies to prevent re-mounting)
  const cleanup = useCallback(() => {
    // Clear all timeouts
    state.loadingTimeouts.forEach(timeout => clearTimeout(timeout));
    
    // Cancel auto-advance animation frame
    if (state.autoAdvanceId) {
      cancelAnimationFrame(state.autoAdvanceId);
    }
    
    // Remove preloaded iframes
    preloadedIframesRef.current.forEach(iframe => {
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    });
    preloadedIframesRef.current = [];
  }, []);

  // Enhanced navigation with loading state management
  const navigateToIndex = useCallback((
    newIndex: number, 
    navigationMethod: 'next-button' | 'prev-button' | 'dot-click' | 'auto-advance'
  ) => {
    if (newIndex < 0 || newIndex >= websites.length) return;
    
    logger.info('WebsiteCarousel', 'Navigation initiated', {
      fromIndex: state.currentIndex,
      toIndex: newIndex,
      websiteTitle: websites[newIndex]?.title,
      isPreloaded: state.preloadedFrames.has(newIndex),
      navigationMethod,
      componentUptime: Date.now() - componentMountTime.current
    });

    // Clear any existing loading timeout for the current index
    dispatch({ type: 'CLEAR_LOADING_TIMEOUT', payload: state.currentIndex });

    // Only show loading if iframe is not preloaded
    if (!state.preloadedFrames.has(newIndex)) {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      // Set timeout to hide loading state if iframe takes too long
      const timeout = setTimeout(() => {
        dispatch({ type: 'SET_LOADING', payload: false });
        logger.warn('WebsiteCarousel', 'Loading timeout reached', {
          index: newIndex,
          websiteTitle: websites[newIndex]?.title,
          timeoutDuration: loadingTimeout
        });
      }, loadingTimeout);
      
      dispatch({ 
        type: 'ADD_LOADING_TIMEOUT', 
        payload: { index: newIndex, timeout } 
      });
    }

    dispatch({ type: 'SET_CURRENT_INDEX', payload: newIndex });

    // Pause auto-advance for manual navigation
    if (navigationMethod !== 'auto-advance') {
      dispatch({ type: 'SET_PAUSED', payload: true });
      setTimeout(() => {
        dispatch({ type: 'SET_PAUSED', payload: false });
      }, pauseDuration);
    }
  }, [state.currentIndex, state.preloadedFrames, websites, loadingTimeout, pauseDuration]);

  // Navigation functions
  const nextSlide = useCallback(() => {
    const nextIndex = state.currentIndex === websites.length - 1 ? 0 : state.currentIndex + 1;
    navigateToIndex(nextIndex, 'next-button');
  }, [state.currentIndex, websites.length, navigateToIndex]);

  const prevSlide = useCallback(() => {
    const prevIndex = state.currentIndex === 0 ? websites.length - 1 : state.currentIndex - 1;
    navigateToIndex(prevIndex, 'prev-button');
  }, [state.currentIndex, websites.length, navigateToIndex]);

  const goToSlide = useCallback((index: number) => {
    navigateToIndex(index, 'dot-click');
  }, [navigateToIndex]);

  // Enhanced iframe event handlers
  const handleIframeLoad = useCallback(() => {
    dispatch({ type: 'SET_LOADING', payload: false });
    dispatch({ type: 'CLEAR_LOADING_TIMEOUT', payload: state.currentIndex });
    
    logger.debug('WebsiteCarousel', 'Main iframe loaded successfully', {
      currentIndex: state.currentIndex,
      websiteTitle: websites[state.currentIndex]?.title,
      websiteUrl: websites[state.currentIndex]?.url,
      loadTime: Date.now() - componentMountTime.current
    });
  }, [state.currentIndex, websites]);

  const handleIframeError = useCallback(() => {
    dispatch({ type: 'SET_LOADING', payload: false });
    dispatch({ type: 'CLEAR_LOADING_TIMEOUT', payload: state.currentIndex });
    
    logger.error('WebsiteCarousel', 'Main iframe failed to load', undefined, {
      currentIndex: state.currentIndex,
      websiteTitle: websites[state.currentIndex]?.title,
      websiteUrl: websites[state.currentIndex]?.url,
      errorType: 'main-iframe-error'
    });
  }, [state.currentIndex, websites]);

  // Optimized preloading with error handling and performance tracking
  useEffect(() => {
    if (websites.length === 0) return;

    const preloadStartTime = performance.now();
    let preloadedCount = 0;

    const preloadAllFrames = () => {
      websites.forEach((website, index) => {
        // Create hidden iframe for preloading
        const iframe = document.createElement('iframe');
        iframe.src = website.url;
        iframe.style.cssText = `
          position: absolute;
          left: -9999px;
          top: -9999px;
          width: 1px;
          height: 1px;
          opacity: 0;
          pointer-events: none;
          border: none;
        `;
        iframe.setAttribute('loading', 'lazy');
        iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin');
        
        const iframeLoadStart = performance.now();
        
        iframe.onload = () => {
          const loadTime = performance.now() - iframeLoadStart;
          preloadedCount++;
          
          logger.info('WebsiteCarousel', 'Iframe preloaded successfully', {
            index,
            websiteTitle: website.title,
            websiteUrl: website.url,
            loadTime: Math.round(loadTime)
          });
          
          dispatch({ type: 'ADD_PRELOADED_FRAME', payload: index });
          
          // If this is the current iframe, hide loading
          if (index === state.currentIndex) {
            dispatch({ type: 'SET_LOADING', payload: false });
          }
          
          // Log completion stats when all frames are preloaded
          if (preloadedCount === websites.length) {
            const totalPreloadTime = performance.now() - preloadStartTime;
            logger.info('WebsiteCarousel', 'All iframes preloaded', {
              totalCount: websites.length,
              totalTime: Math.round(totalPreloadTime),
              averageTime: Math.round(totalPreloadTime / websites.length)
            });
          }
        };
        
        iframe.onerror = () => {
          preloadedCount++;
          logger.error('WebsiteCarousel', 'Iframe preload failed', undefined, {
            index,
            websiteTitle: website.title,
            websiteUrl: website.url,
            errorType: 'iframe-preload-error'
          });
          
          // Mark as preloaded even if error to prevent infinite loading
          dispatch({ type: 'ADD_PRELOADED_FRAME', payload: index });
          
          // If current iframe fails, hide loading
          if (index === state.currentIndex) {
            dispatch({ type: 'SET_LOADING', payload: false });
          }
        };
        
        // Add to document and track reference
        document.body.appendChild(iframe);
        preloadedIframesRef.current.push(iframe);
      });
    };

    // Start preloading immediately
    preloadAllFrames();

    // Component mount logging
    logger.info('WebsiteCarousel', 'Component mounted', {
      totalWebsites: websites.length,
      initialIndex: state.currentIndex,
      userAgent: navigator.userAgent,
      screenSize: {
        width: window.innerWidth,
        height: window.innerHeight
      }
    });

    // Cleanup on unmount only
    return () => {
      // Clear all timeouts
      state.loadingTimeouts.forEach(timeout => clearTimeout(timeout));
      
      // Cancel auto-advance animation frame
      if (state.autoAdvanceId) {
        cancelAnimationFrame(state.autoAdvanceId);
      }
      
      // Remove preloaded iframes
      preloadedIframesRef.current.forEach(iframe => {
        if (iframe.parentNode) {
          iframe.parentNode.removeChild(iframe);
        }
      });
      preloadedIframesRef.current = [];
    };
  }, [websites]);

  // Optimized auto-advance using requestAnimationFrame
  useEffect(() => {
    if (state.isPaused || websites.length <= 1) return;

    const autoAdvance = () => {
      const currentTime = performance.now();
      
      if (currentTime - lastAutoAdvanceTime.current >= autoAdvanceInterval) {
        const nextIndex = state.currentIndex === websites.length - 1 ? 0 : state.currentIndex + 1;
        navigateToIndex(nextIndex, 'auto-advance');
        lastAutoAdvanceTime.current = currentTime;
      }
      
      const id = requestAnimationFrame(autoAdvance);
      dispatch({ type: 'SET_AUTO_ADVANCE_ID', payload: id });
    };

    // Initialize the auto-advance timer
    lastAutoAdvanceTime.current = performance.now();
    const id = requestAnimationFrame(autoAdvance);
    dispatch({ type: 'SET_AUTO_ADVANCE_ID', payload: id });

    return () => {
      if (id) {
        cancelAnimationFrame(id);
      }
    };
  }, [state.isPaused, state.currentIndex, websites.length, autoAdvanceInterval, navigateToIndex]);

  // Handle loading state changes based on preloaded status
  useEffect(() => {
    if (state.preloadedFrames.has(state.currentIndex)) {
      dispatch({ type: 'SET_LOADING', payload: false });
      dispatch({ type: 'CLEAR_LOADING_TIMEOUT', payload: state.currentIndex });
    }
  }, [state.currentIndex, state.preloadedFrames]);

  return {
    currentIndex: state.currentIndex,
    isLoading: state.isLoading,
    preloadedFrames: state.preloadedFrames,
    isPaused: state.isPaused,
    nextSlide,
    prevSlide,
    goToSlide,
    handleIframeLoad,
    handleIframeError,
  };
};