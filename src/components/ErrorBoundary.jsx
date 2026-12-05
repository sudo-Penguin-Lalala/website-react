import { Component } from "preact";
import "./ErrorBoundary.css";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidMount() {
    if (typeof window !== "undefined") {
      window.addEventListener("popstate", this.handlePopState);
    }
  }

  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, error: null });
    }
  }

  componentWillUnmount() {
    if (typeof window !== "undefined") {
      window.removeEventListener("popstate", this.handlePopState);
    }
  }

  handlePopState = () => {
    if (this.state.hasError) {
      this.setState({ hasError: false, error: null });
    }
  };

  componentDidCatch(error, errorInfo) {
    console.error("Uncaught error caught by ErrorBoundary:", error, errorInfo);
  }

  handleReload = () => {
    try {
      if (typeof window !== "undefined") {
        window.location.reload();
      }
    } catch (err) {
      console.warn("Window reload failed, resetting error boundary state:", err);
      this.setState({ hasError: false, error: null });
    }
  };

  handleBackHome = () => {
    try {
      if (typeof window !== "undefined") {
        window.location.assign("/");
      }
    } catch (err) {
      console.warn("Navigate home failed, resetting error boundary state:", err);
      this.setState({ hasError: false, error: null });
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary" role="alert">
          <div className="error-boundary__card">
            <span className="error-boundary__code">500: System Error</span>
            <h1 className="error-boundary__title">Something went wrong</h1>
            <p className="error-boundary__msg">
              An unexpected error occurred while loading this page.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
              <button
                type="button"
                className="error-boundary__btn"
                onClick={this.handleReload}
              >
                Reload Page
              </button>
              <button
                type="button"
                className="error-boundary__btn"
                onClick={this.handleBackHome}
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
