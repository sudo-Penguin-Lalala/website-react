import { useEffect } from "preact/compat";
import ErrorBoundary from "./components/ErrorBoundary";
import HomeV2 from "./features/home/HomeV2";
import "./App.css";

function AppContent() {
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.setAttribute("data-theme", "nord");
    document.documentElement.style.colorScheme = "dark";
    const meta = document.querySelector('meta[name="theme-color"]:not([media])');
    if (meta) meta.setAttribute("content", "#0e1217");
  }, []);

  return (
    <>
      <a href="#main-content" className="nc-skip-link">
        Skip to content
      </a>
      <HomeV2 />
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}

export default App;
