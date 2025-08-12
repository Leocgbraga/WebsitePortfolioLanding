import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import { logger } from "@shared/logger";

const app = express();

// Security middleware
app.set('trust proxy', 1);
app.disable('x-powered-by');

// Security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
  
  // Content Security Policy
  res.setHeader('Content-Security-Policy', 
    "default-src 'self'; " +
    "script-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
    "font-src 'self' https://fonts.gstatic.com; " +
    "img-src 'self' data: https:; " +
    "connect-src 'self' https:; " +
    "frame-src 'self' https:;"
  );
  
  next();
});

// Body parsing with size limits
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: false, limit: '10mb' }));

// Enhanced request logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  const requestId = `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  
  // Add request ID to headers for tracking
  req.headers['x-request-id'] = requestId;
  res.setHeader('X-Request-ID', requestId);

  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  // Log incoming request
  if (path.startsWith("/api")) {
    logger.info('Request', `Incoming ${req.method} ${path}`, {
      requestId,
      method: req.method,
      path,
      ip: req.ip,
      userAgent: req.get('User-Agent'),
      contentType: req.get('Content-Type'),
      contentLength: req.get('Content-Length'),
      query: Object.keys(req.query).length > 0 ? req.query : undefined,
      hasBody: req.method !== 'GET' && Object.keys(req.body || {}).length > 0
    });
  }

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    
    if (path.startsWith("/api")) {
      const logLevel = res.statusCode >= 500 ? 'error' : 
                     res.statusCode >= 400 ? 'warn' : 'info';
      
      logger[logLevel]('Response', `${req.method} ${path} ${res.statusCode} in ${duration}ms`, undefined, {
        requestId,
        method: req.method,
        path,
        statusCode: res.statusCode,
        duration,
        responseSize: res.get('Content-Length'),
        cached: res.get('X-Cache-Status'),
        response: capturedJsonResponse && Object.keys(capturedJsonResponse).length < 5 
          ? capturedJsonResponse 
          : capturedJsonResponse ? '(large response)' : undefined
      });

      // Track slow requests
      if (duration > 1000) {
        logger.warn('Performance', 'Slow request detected', {
          requestId,
          method: req.method,
          path,
          duration,
          statusCode: res.statusCode
        });
      }

      // Log errors with more detail
      if (res.statusCode >= 500) {
        logger.error('ServerError', 'Server error response', undefined, {
          requestId,
          method: req.method,
          path,
          statusCode: res.statusCode,
          duration,
          userAgent: req.get('User-Agent'),
          ip: req.ip
        });
      }
    }

    // Original console log for compatibility
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  const server = await registerRoutes(app);

  // Enhanced error handling middleware
  app.use((err: any, req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    const requestId = req.headers['x-request-id'] as string || 'unknown';
    const errorId = `err_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Comprehensive error logging
    logger.error('ExpressError', 'Express error handler triggered', err, {
      errorId,
      requestId,
      status,
      method: req.method,
      path: req.path,
      ip: req.ip,
      userAgent: req.get('User-Agent'),
      query: req.query,
      body: req.method !== 'GET' ? req.body : undefined,
      headers: {
        'content-type': req.get('Content-Type'),
        'accept': req.get('Accept'),
        'origin': req.get('Origin'),
        'referer': req.get('Referer')
      },
      timestamp: new Date().toISOString(),
      stack: err.stack
    });

    // Don't expose sensitive error details in production
    const responseMessage = app.get("env") === "production" && status >= 500 
      ? "Internal Server Error" 
      : message;

    // Include error ID in response for tracking
    const response = {
      message: responseMessage,
      errorId: errorId,
      timestamp: new Date().toISOString()
    };

    // Add debug info in development
    if (app.get("env") === "development") {
      (response as any).stack = err.stack;
      (response as any).details = {
        originalMessage: message,
        status: status,
        name: err.name
      };
    }

    res.status(status).json(response);
    
    // Original console log for compatibility
    log(`Error ${status}: ${message} - ${req.method} ${req.path} (ID: ${errorId})`);
    
    // Only throw in development to avoid crashing production
    if (app.get("env") === "development") {
      throw err;
    }
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // ALWAYS serve the app on the port specified in the environment variable PORT
  // Other ports are firewalled. Default to 5000 if not specified.
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const port = parseInt(process.env.PORT || '5000', 10);
  
  // Log startup information
  logger.info('Startup', 'Starting server', {
    port,
    environment: app.get("env"),
    nodeVersion: process.version,
    pid: process.pid,
    platform: process.platform,
    memory: process.memoryUsage(),
    timestamp: new Date().toISOString()
  });

  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true,
  }, () => {
    log(`serving on port ${port}`);
    logger.info('Server', 'Server listening successfully', {
      port,
      host: "0.0.0.0",
      environment: app.get("env"),
      uptime: process.uptime()
    });
  });

  // Handle process events for clean shutdown
  process.on('SIGTERM', () => {
    logger.info('Shutdown', 'SIGTERM received, starting graceful shutdown');
    server.close(() => {
      logger.info('Shutdown', 'Server closed successfully');
      process.exit(0);
    });
  });

  process.on('SIGINT', () => {
    logger.info('Shutdown', 'SIGINT received, starting graceful shutdown');
    server.close(() => {
      logger.info('Shutdown', 'Server closed successfully');
      process.exit(0);
    });
  });

  process.on('uncaughtException', (error) => {
    logger.critical('Process', 'Uncaught exception', error, {
      pid: process.pid,
      memory: process.memoryUsage(),
      uptime: process.uptime()
    });
    process.exit(1);
  });

  process.on('unhandledRejection', (reason, promise) => {
    logger.critical('Process', 'Unhandled promise rejection', reason as Error, {
      promise: promise.toString(),
      pid: process.pid,
      memory: process.memoryUsage(),
      uptime: process.uptime()
    });
  });
})();
