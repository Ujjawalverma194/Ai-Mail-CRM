import React from 'react';
import { AlertTriangle, RefreshCcw } from 'lucide-react';
import Button from '../ui/Button/Button';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // You can also log the error to an error reporting service here (e.g. Sentry)
    console.error("Uncaught error in ErrorBoundary:", error, errorInfo);
    this.setState({ errorInfo });
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      // Fallback UI
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'var(--surface, #FFFFFF)',
          padding: '24px',
          textAlign: 'center'
        }}>
          <AlertTriangle size={64} color="var(--danger, #EF4444)" style={{ marginBottom: '24px' }} />
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--text-primary, #111827)', marginBottom: '8px' }}>
            Something went wrong
          </h1>
          <p style={{ color: 'var(--text-secondary, #6B7280)', maxWidth: '500px', marginBottom: '32px' }}>
            A critical error occurred while rendering the application. Our engineering team has been notified.
          </p>
          
          <Button 
            variant="primary" 
            icon={<RefreshCcw size={16} />} 
            onClick={this.handleReload}
          >
            Reload Application
          </Button>

          {process.env.NODE_ENV === 'development' && (
            <div style={{ marginTop: '48px', textAlign: 'left', maxWidth: '800px', overflowX: 'auto', backgroundColor: '#F8717111', padding: '16px', borderRadius: '8px', border: '1px solid #F8717144' }}>
              <p style={{ fontWeight: 'bold', color: 'var(--danger)', marginBottom: '8px' }}>
                {this.state.error?.toString()}
              </p>
              <pre style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                {this.state.errorInfo?.componentStack}
              </pre>
            </div>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
