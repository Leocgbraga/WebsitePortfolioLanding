import React, { useState } from 'react';
import { motion } from 'framer-motion';
import WebsiteCarousel from './website-carousel';
import OptimizedWebsiteCarousel from './optimized-website-carousel';

/**
 * Comparison component to demonstrate differences between original and optimized carousel
 * This is for testing/demo purposes only
 */
const CarouselComparison: React.FC = () => {
  const [showOptimized, setShowOptimized] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Carousel Optimization Comparison
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Compare the original and optimized WebsiteCarousel components
          </p>
          
          {/* Toggle Switch */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className={`font-medium ${!showOptimized ? 'text-blue-600' : 'text-gray-500'}`}>
              Original
            </span>
            <button
              onClick={() => setShowOptimized(!showOptimized)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                showOptimized ? 'bg-blue-600' : 'bg-gray-200'
              }`}
              role="switch"
              aria-checked={showOptimized}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  showOptimized ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`font-medium ${showOptimized ? 'text-blue-600' : 'text-gray-500'}`}>
              Optimized
            </span>
          </div>

          {/* Feature Comparison */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">Key Improvements</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Performance</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>✅ RequestAnimationFrame auto-advance</li>
                  <li>✅ useReducer state management</li>
                  <li>✅ Memory leak prevention</li>
                  <li>✅ Optimized re-renders with React.memo</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">User Experience</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>✅ Full keyboard navigation</li>
                  <li>✅ ARIA accessibility labels</li>
                  <li>✅ Loading timeout protection</li>
                  <li>✅ Better visual feedback</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Component Display */}
        <motion.div
          key={showOptimized ? 'optimized' : 'original'}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {showOptimized ? (
            <OptimizedWebsiteCarousel data-testid="optimized-carousel" />
          ) : (
            <WebsiteCarousel />
          )}
        </motion.div>

        {/* Instructions */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-medium text-blue-900 mb-2">Testing Instructions</h3>
          <div className="text-sm text-blue-800 space-y-2">
            <p><strong>Keyboard Navigation:</strong> Use arrow keys, Home, End, Enter, or Space</p>
            <p><strong>Performance:</strong> Open DevTools → Performance tab to compare</p>
            <p><strong>Accessibility:</strong> Test with screen reader or axe extension</p>
            <p><strong>Mobile:</strong> Test touch gestures and responsive design</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarouselComparison;