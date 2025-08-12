// Centralized logging system for both client and server
export enum LogLevel {
  DEBUG = 'debug',
  INFO = 'info',
  WARN = 'warn',
  ERROR = 'error',
  CRITICAL = 'critical'
}

export interface LogEntry {
  timestamp: string;
  level: LogLevel;
  source: 'client' | 'server';
  component: string;
  message: string;
  error?: {
    name: string;
    message: string;
    stack?: string;
  };
  context?: Record<string, any>;
  userAgent?: string;
  url?: string;
  userId?: string;
  sessionId?: string;
}

export class Logger {
  private static instance: Logger;
  private isDevelopment: boolean;

  constructor() {
    this.isDevelopment = process.env.NODE_ENV === 'development' || 
                        (typeof window !== 'undefined' && window.location.hostname === 'localhost');
  }

  static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  private formatLogEntry(entry: LogEntry): string {
    const timestamp = new Date(entry.timestamp).toISOString();
    const prefix = `[${timestamp}] ${entry.level.toUpperCase()} [${entry.source}:${entry.component}]`;
    
    let message = `${prefix} ${entry.message}`;
    
    if (entry.context && Object.keys(entry.context).length > 0) {
      message += ` | Context: ${JSON.stringify(entry.context)}`;
    }
    
    if (entry.error) {
      message += ` | Error: ${entry.error.name}: ${entry.error.message}`;
      if (this.isDevelopment && entry.error.stack) {
        message += `\nStack: ${entry.error.stack}`;
      }
    }
    
    if (entry.url) {
      message += ` | URL: ${entry.url}`;
    }
    
    return message;
  }

  private shouldLog(level: LogLevel): boolean {
    if (this.isDevelopment) return true;
    
    // In production, only log warnings and above
    const levelPriority = {
      [LogLevel.DEBUG]: 0,
      [LogLevel.INFO]: 1,
      [LogLevel.WARN]: 2,
      [LogLevel.ERROR]: 3,
      [LogLevel.CRITICAL]: 4
    };
    
    return levelPriority[level] >= levelPriority[LogLevel.WARN];
  }

  log(entry: Partial<LogEntry> & { level: LogLevel; component: string; message: string }): void {
    if (!this.shouldLog(entry.level)) return;

    const fullEntry: LogEntry = {
      timestamp: new Date().toISOString(),
      source: typeof window !== 'undefined' ? 'client' : 'server',
      userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : undefined,
      url: typeof window !== 'undefined' ? window.location.href : undefined,
      ...entry
    };

    const formattedMessage = this.formatLogEntry(fullEntry);

    // Console logging with appropriate method
    switch (entry.level) {
      case LogLevel.DEBUG:
        console.debug(formattedMessage);
        break;
      case LogLevel.INFO:
        console.info(formattedMessage);
        break;
      case LogLevel.WARN:
        console.warn(formattedMessage);
        break;
      case LogLevel.ERROR:
      case LogLevel.CRITICAL:
        console.error(formattedMessage);
        break;
    }

    // Send to server in production (client-side only)
    if (typeof window !== 'undefined' && !this.isDevelopment && entry.level !== LogLevel.DEBUG) {
      this.sendToServer(fullEntry).catch(err => {
        console.error('Failed to send log to server:', err);
      });
    }
  }

  private async sendToServer(entry: LogEntry): Promise<void> {
    try {
      await fetch('/api/logs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(entry),
      });
    } catch (error) {
      // Silently fail to avoid infinite loops
    }
  }

  debug(component: string, message: string, context?: Record<string, any>): void {
    this.log({ level: LogLevel.DEBUG, component, message, context });
  }

  info(component: string, message: string, context?: Record<string, any>): void {
    this.log({ level: LogLevel.INFO, component, message, context });
  }

  warn(component: string, message: string, context?: Record<string, any>): void {
    this.log({ level: LogLevel.WARN, component, message, context });
  }

  error(component: string, message: string, error?: Error, context?: Record<string, any>): void {
    this.log({
      level: LogLevel.ERROR,
      component,
      message,
      error: error ? {
        name: error.name,
        message: error.message,
        stack: error.stack
      } : undefined,
      context
    });
  }

  critical(component: string, message: string, error?: Error, context?: Record<string, any>): void {
    this.log({
      level: LogLevel.CRITICAL,
      component,
      message,
      error: error ? {
        name: error.name,
        message: error.message,
        stack: error.stack
      } : undefined,
      context
    });
  }
}

// Export singleton instance
export const logger = Logger.getInstance();