import React from 'react';
import { logger } from '@shared/logger';

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
  errorId: string;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error: Error; errorId: string; retry: () => void }>;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  private retryCount = 0;
  private maxRetries = 3;

  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { 
      hasError: false,
      errorId: this.generateErrorId()
    };
  }

  private generateErrorId(): string {
    return `err_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { 
      hasError: true, 
      error,
      errorId: `err_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    const errorId = this.state.errorId;
    
    // Log comprehensive error details
    logger.critical('ErrorBoundary', 'React component error caught', error, {
      errorId,
      componentStack: errorInfo.componentStack,
      errorBoundary: this.constructor.name,
      retryCount: this.retryCount,
      props: this.props,
      errorInfo: {
        componentStack: errorInfo.componentStack,
        errorBoundary: errorInfo.errorBoundary
      },
      userAgent: navigator.userAgent,
      timestamp: new Date().toISOString(),
      url: window.location.href,
      viewport: {
        width: window.innerWidth,
        height: window.innerHeight
      }
    });

    // Track error patterns for debugging
    const errorPattern = {
      errorType: error.name,
      errorMessage: error.message,
      component: errorInfo.componentStack.split('\n')[1]?.trim() || 'unknown',
      timestamp: Date.now()
    };

    // Store error pattern in sessionStorage for debugging
    try {
      const existingErrors = JSON.parse(sessionStorage.getItem('errorPatterns') || '[]');
      existingErrors.push(errorPattern);
      // Keep only last 10 errors
      if (existingErrors.length > 10) {
        existingErrors.splice(0, existingErrors.length - 10);
      }
      sessionStorage.setItem('errorPatterns', JSON.stringify(existingErrors));
    } catch (storageError) {
      logger.warn('ErrorBoundary', 'Failed to store error pattern', { error: storageError });
    }
  }

  private handleRetry = () => {
    if (this.retryCount < this.maxRetries) {
      this.retryCount++;
      logger.info('ErrorBoundary', 'User initiated retry', { 
        errorId: this.state.errorId,
        retryCount: this.retryCount 
      });
      this.setState({ 
        hasError: false, 
        error: undefined,
        errorId: this.generateErrorId()
      });
    } else {
      logger.warn('ErrorBoundary', 'Max retry attempts reached', { 
        errorId: this.state.errorId,
        maxRetries: this.maxRetries 
      });
      window.location.reload();
    }
  };

  private handleReportError = () => {
    logger.info('ErrorBoundary', 'User requested error report', { 
      errorId: this.state.errorId 
    });
    
    const errorReport = {
      errorId: this.state.errorId,
      error: this.state.error?.message,
      stack: this.state.error?.stack,
      url: window.location.href,
      userAgent: navigator.userAgent,
      timestamp: new Date().toISOString()
    };
    
    // Copy to clipboard for easy reporting
    navigator.clipboard.writeText(JSON.stringify(errorReport, null, 2)).then(() => {
      alert('Error details copied to clipboard. Please share this with support.');
    }).catch(() => {
      // Fallback: show in modal
      const errorText = JSON.stringify(errorReport, null, 2);
      const newWindow = window.open('', '_blank');
      if (newWindow) {
        newWindow.document.write(`<pre>${errorText}</pre>`);
      }
    });
  };

  render() {
    if (this.state.hasError) {
      // Use custom fallback if provided
      if (this.props.fallback) {
        const FallbackComponent = this.props.fallback;
        return (
          <FallbackComponent 
            error={this.state.error!} 
            errorId={this.state.errorId}
            retry={this.handleRetry}
          />
        );
      }

      // Default error UI
      return (
        <div className="min-h-screen flex items-center justify-center bg-ds-white px-4">
          <div className="text-center max-w-md mx-auto">
            <div className="w-16 h-16 bg-ds-azure/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-ds-azure" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-ds-night mb-4">Something went wrong</h2>
            <p className="text-ds-night/70 mb-2">
              We're sorry, but something unexpected happened.
            </p>
            <p className="text-ds-night/50 text-sm mb-6">
              Error ID: {this.state.errorId}
            </p>
            
            <div className="space-y-3">
              <button
                onClick={this.handleRetry}
                className="w-full bg-ds-azure text-white px-6 py-3 rounded-lg hover:bg-ds-azure/90 transition-colors font-medium"
                disabled={this.retryCount >= this.maxRetries}
              >
                {this.retryCount >= this.maxRetries ? 'Refreshing Page...' : `Try Again (${this.maxRetries - this.retryCount} attempts left)`}
              </button>
              
              <button
                onClick={this.handleReportError}
                className="w-full bg-ds-night/10 text-ds-night px-6 py-2 rounded-lg hover:bg-ds-night/20 transition-colors text-sm"
              >
                Copy Error Details
              </button>
            </div>

            {process.env.NODE_ENV === 'development' && this.state.error && (
              <details className="mt-6 text-left">
                <summary className="cursor-pointer text-ds-night/60 hover:text-ds-night text-sm">
                  Development Error Details
                </summary>
                <div className="mt-2 p-4 bg-red-50 border border-red-200 rounded text-red-700 text-xs">
                  <div className="mb-2">
                    <strong>Error:</strong> {this.state.error.name}: {this.state.error.message}
                  </div>
                  <div className="mb-2">
                    <strong>Error ID:</strong> {this.state.errorId}
                  </div>
                  <div className="mb-2">
                    <strong>Retry Count:</strong> {this.retryCount}/{this.maxRetries}
                  </div>
                  <pre className="overflow-auto max-h-40 text-xs">
                    {this.state.error.stack}
                  </pre>
                </div>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}