# Comprehensive Logging System Guide for Daedastream

## Overview

This guide explains the comprehensive logging system implemented throughout the Daedastream website, designed for easy debugging and issue resolution by Replit development teams.

## 🎯 **Structured for Replit Teams**

All logs follow a consistent format that makes debugging straightforward:
```
[timestamp] LEVEL [source:component] message | Context: {data} | URL: {url}
```

## 📊 **Log Levels & When They're Used**

### 🔍 **DEBUG** - Development insights
- Component lifecycle events
- Performance measurements
- Feature flag states
- Development-only information

### ℹ️ **INFO** - Normal operations
- User interactions (clicks, navigation)
- Successful API calls
- Component mounting/unmounting
- Performance metrics within normal ranges

### ⚠️ **WARN** - Attention needed but not critical
- Slow performance (>100ms renders, >500ms interactions)
- Failed resource loading (images, fonts)
- Fallback behaviors triggered
- Non-critical API failures with retries

### ❌ **ERROR** - Actual problems requiring investigation
- Component errors caught by error boundaries
- Failed API calls after retries
- Authentication/authorization failures
- Data validation errors

### 🚨 **CRITICAL** - Immediate attention required
- Application crashes
- Security violations
- Data corruption
- Service unavailability

## 🔧 **Centralized Logger (`shared/logger.ts`)**

### Features:
- **Environment-aware**: Verbose in development, selective in production
- **Client-to-server relay**: Critical errors sent to server for aggregation
- **Context enrichment**: Automatically adds timestamps, URLs, user agent
- **Performance tracking**: Built-in timing and measurement capabilities

### Usage Examples:
```typescript
import { logger } from "@shared/logger";

// Simple logging
logger.info('ComponentName', 'User clicked button');

// With context
logger.error('ApiCall', 'Request failed', error, {
  endpoint: '/api/users',
  userId: '123',
  retryAttempt: 2
});

// Performance tracking
logger.warn('Performance', 'Slow render detected', {
  duration: 150,
  threshold: 100,
  component: 'WebsiteCarousel'
});
```

## 🌐 **Server-Side Logging (`server/index.ts` & `server/routes.ts`)**

### Request/Response Tracking:
- Every API request logged with unique request ID
- Response times and status codes tracked
- Slow requests (>1000ms) automatically flagged
- Error responses get detailed context

### Error Handling:
- Comprehensive error details (stack traces in development)
- Request context preservation
- Automatic error ID generation for tracking
- Graceful error responses (no sensitive data leakage)

### API Endpoints for Log Collection:
- `POST /api/logs` - Client-side log collection
- `POST /api/error-report` - User error reporting
- `GET /api/health` - Service health checks
- `GET /api/debug` - Development debugging info

## 🎨 **Client-Side Component Logging**

### Error Boundary Enhancement (`client/src/components/error-boundary.tsx`):
- Detailed React error context
- Component stack traces
- Retry mechanisms with tracking
- User-friendly error reporting
- Error pattern detection

### Website Carousel Logging (`client/src/components/website-carousel.tsx`):
- Iframe preloading success/failure tracking
- User navigation patterns
- Performance metrics for carousel interactions
- Loading state transitions

### Custom Hooks for Logging:

#### `useErrorTracking` Hook:
```typescript
const { logError, logWarning, logInfo } = useErrorTracking({
  component: 'MyComponent',
  trackUnhandledErrors: true,
  trackPromiseRejections: true,
  trackResourceErrors: true
});
```

#### `usePerformanceTracking` Hook:
```typescript
const { markRenderStart, markRenderEnd, trackInteraction } = usePerformanceTracking({
  component: 'MyComponent',
  trackRenderTime: true,
  trackUserInteractions: true
});
```

## 📱 **Application-Level Logging (`client/src/main.tsx`)**

### Automatic Tracking:
- Page load performance metrics
- Web Vitals (LCP, CLS, FCP)
- Query/mutation failures (TanStack Query)
- Visibility changes
- User session tracking

### Performance Monitoring:
- First Paint / First Contentful Paint
- DOM Interactive timing
- Total page load time
- Navigation type tracking

## 🔍 **How Replit Teams Can Use These Logs**

### 1. **Finding Specific Issues**
Search console output for:
- Error IDs: `err_1641234567_abc123def`
- Request IDs: `req_1641234567_xyz789ghi`
- Component names: `WebsiteCarousel`, `ErrorBoundary`
- Log levels: `ERROR`, `CRITICAL`, `WARN`

### 2. **Performance Investigation**
Look for logs containing:
- `type: 'performance-warning'`
- `Slow request detected`
- `Slow render detected`
- `Web Vitals` metrics

### 3. **User Experience Issues**
Track user interactions:
- Navigation patterns in carousel
- Error boundary activations
- Failed resource loading
- Page visibility changes

### 4. **Production Debugging**
Critical logs are automatically sent to server:
- Check server console for aggregated client errors
- Use error IDs to correlate client/server issues
- Review health check endpoints for service status

## 🛠 **Log Format Specifications**

### Standard Log Entry:
```json
{
  "timestamp": "2025-08-12T04:03:19.202Z",
  "level": "info",
  "source": "client",
  "component": "WebsiteCarousel",
  "message": "Iframe preloaded successfully",
  "context": {
    "index": 3,
    "websiteTitle": "Aerocell",
    "websiteUrl": "https://aerocell.replit.app",
    "loadTime": 1430
  },
  "url": "https://daedastream.com/",
  "userAgent": "Mozilla/5.0...",
  "sessionId": "session_abc123"
}
```

### Error Log Entry:
```json
{
  "timestamp": "2025-08-12T04:03:19.202Z",
  "level": "error",
  "source": "server",
  "component": "ExpressError",
  "message": "Express error handler triggered",
  "error": {
    "name": "ValidationError",
    "message": "Invalid input data",
    "stack": "Error: Invalid input data\n    at..."
  },
  "context": {
    "errorId": "err_1641234567_abc123",
    "requestId": "req_1641234567_xyz789",
    "method": "POST",
    "path": "/api/logs",
    "statusCode": 400,
    "ip": "192.168.1.1"
  }
}
```

## 🚀 **Production Deployment Considerations**

### Log Retention:
- Console logs: Available in Replit deployment console
- Client errors: Automatically sent to server
- Performance metrics: Logged for analysis

### Privacy & Security:
- No sensitive user data in logs
- Email addresses masked in error reports
- Error stack traces only in development
- IP addresses logged for debugging only

### Performance Impact:
- Minimal overhead (< 1ms per log entry)
- Batched client-to-server transmission
- Debug logs disabled in production
- Automatic log rotation and cleanup

## 🔧 **Customization & Extension**

### Adding New Components:
1. Import logger: `import { logger } from "@shared/logger";`
2. Use consistent component naming
3. Log key user interactions and state changes
4. Include relevant context data

### Performance Tracking:
1. Use performance hooks for automatic tracking
2. Mark important milestones
3. Set appropriate thresholds for warnings
4. Track user interaction patterns

### Error Handling:
1. Use error boundaries for React components
2. Provide meaningful error messages
3. Include recovery mechanisms where possible
4. Generate unique error IDs for tracking

---

## 📞 **Quick Debugging Commands**

### In Browser Console:
```javascript
// View recent errors
JSON.parse(sessionStorage.getItem('errorPatterns') || '[]')

// Check performance entries
performance.getEntriesByType('navigation')
performance.getEntriesByType('paint')

// Force error report
window.postMessage({ type: 'error-report', errorId: 'test' }, '*')
```

### Server Logs:
```bash
# Filter by component
grep "WebsiteCarousel" logs/app.log

# Filter by error level
grep "ERROR\|CRITICAL" logs/app.log

# Search by error ID
grep "err_1641234567_abc123" logs/app.log
```

This comprehensive logging system ensures that any issues can be quickly identified, debugged, and resolved with full context and traceability.