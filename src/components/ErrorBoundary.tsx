import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  label?: string;
  resetKey?: string;
}

interface ErrorBoundaryState {
  error: Error | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (this.state.error && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Shivalinga ErrorBoundary caught error:', error, info);
  }

  render() {
    const { error } = this.state;
    if (error) {
      return (
        <div
          role="alert"
          className="m-4 max-w-3xl mx-auto rounded-xl border border-red-500/60 bg-red-950/90 text-red-100 p-4 sm:p-5 space-y-2.5 shadow-lg"
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-red-200">
              {this.props.label ? `${this.props.label} Error` : 'Application Error'}
            </h2>
            <button
              type="button"
              onClick={() => this.setState({ error: null })}
              className="px-3 py-1 rounded-md bg-red-800 hover:bg-red-700 text-xs font-medium text-white cursor-pointer"
            >
              Dismiss & Retry
            </button>
          </div>
          <p className="text-xs font-mono text-red-100 break-words">
            {error.message || String(error)}
          </p>
          {error.stack && (
            <pre className="text-[11px] font-mono text-red-200/90 bg-black/40 rounded-lg p-3 overflow-x-auto max-h-64 whitespace-pre-wrap break-words">
              {error.stack}
            </pre>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}
