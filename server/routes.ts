import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { logger, LogLevel, type LogEntry } from "@shared/logger";
import { z } from "zod";

// Validation schema for log entries
const logEntrySchema = z.object({
  timestamp: z.string(),
  level: z.nativeEnum(LogLevel),
  source: z.literal('client'),
  component: z.string(),
  message: z.string(),
  error: z.object({
    name: z.string(),
    message: z.string(),
    stack: z.string().optional()
  }).optional(),
  context: z.record(z.any()).optional(),
  userAgent: z.string().optional(),
  url: z.string().optional(),
  userId: z.string().optional(),
  sessionId: z.string().optional()
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Lightweight health check endpoint for uptime monitoring
  app.get("/api/health", (req, res) => {
    // Minimal logging for health checks to reduce noise
    if (req.get('User-Agent')?.includes('monitor') || req.get('User-Agent')?.includes('uptimerobot')) {
      // Skip logging for monitoring services
    } else {
      logger.info('HealthCheck', 'Health check requested', { 
        ip: req.ip,
        userAgent: req.get('User-Agent')
      });
    }
    
    // Simple, lightweight response - no DB or I/O operations
    res.json({ status: "ok" });
  });

  // More detailed status endpoint for debugging
  app.get("/api/status", (req, res) => {
    logger.info('StatusCheck', 'Status check requested', { 
      ip: req.ip,
      userAgent: req.get('User-Agent')
    });
    
    res.json({ 
      status: 'healthy', 
      timestamp: new Date().toISOString(),
      version: process.env.npm_package_version || '1.0.0',
      environment: process.env.NODE_ENV || 'development',
      uptime: process.uptime(),
      memory: process.memoryUsage()
    });
  });

  // Log collection endpoint for client-side errors
  app.post("/api/logs", (req, res) => {
    try {
      const logEntry = logEntrySchema.parse(req.body);
      
      // Add server-side context
      const enhancedLogEntry: LogEntry = {
        ...logEntry,
        sessionId: (req as any).sessionID || 'unknown',
        context: {
          ...logEntry.context,
          serverTimestamp: new Date().toISOString(),
          ip: req.ip,
          forwardedFor: req.get('X-Forwarded-For'),
          requestId: req.get('X-Request-ID') || `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
        }
      };

      // Log to server console with structured format
      logger.log(enhancedLogEntry);

      // In production, you might want to store logs in a database or send to external service
      if (process.env.NODE_ENV === 'production') {
        // Example: await logStorage.store(enhancedLogEntry);
        // Example: await externalLogService.send(enhancedLogEntry);
      }

      res.status(200).json({ 
        success: true, 
        logId: enhancedLogEntry.context?.requestId 
      });

    } catch (error) {
      logger.error('LogAPI', 'Failed to process log entry', error as Error, {
        requestBody: req.body,
        ip: req.ip,
        userAgent: req.get('User-Agent')
      });

      res.status(400).json({ 
        success: false, 
        error: 'Invalid log entry format' 
      });
    }
  });

  // Error reporting endpoint
  app.post("/api/error-report", (req, res) => {
    try {
      const { errorId, description, userEmail, reproductionSteps } = req.body;
      
      logger.error('ErrorReport', 'User submitted error report', undefined, {
        errorId,
        description,
        userEmail: userEmail ? 'provided' : 'not-provided', // Don't log actual email
        hasReproductionSteps: !!reproductionSteps,
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        timestamp: new Date().toISOString()
      });

      // In production, send to support system
      // await supportSystem.createTicket({ errorId, description, userEmail, reproductionSteps });

      res.json({ 
        success: true, 
        ticketId: `ticket_${Date.now()}_${Math.random().toString(36).substr(2, 9)}` 
      });

    } catch (error) {
      logger.error('ErrorReportAPI', 'Failed to process error report', error as Error);
      res.status(500).json({ success: false, error: 'Internal server error' });
    }
  });

  // Debug info endpoint (development only)
  if (process.env.NODE_ENV === 'development') {
    app.get("/api/debug", (req, res) => {
      logger.debug('DebugAPI', 'Debug info requested', { ip: req.ip });
      
      res.json({
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV,
        nodeVersion: process.version,
        memory: process.memoryUsage(),
        uptime: process.uptime(),
        pid: process.pid,
        platform: process.platform,
        headers: req.headers,
        session: (req as any).session
      });
    });
  }

  const httpServer = createServer(app);

  // Log server startup
  httpServer.on('listening', () => {
    logger.info('Server', 'HTTP server started successfully', {
      port: process.env.PORT || 5000,
      environment: process.env.NODE_ENV || 'development',
      pid: process.pid
    });
  });

  // Log server errors
  httpServer.on('error', (error) => {
    logger.critical('Server', 'HTTP server error', error, {
      port: process.env.PORT || 5000,
      environment: process.env.NODE_ENV || 'development'
    });
  });

  return httpServer;
}
