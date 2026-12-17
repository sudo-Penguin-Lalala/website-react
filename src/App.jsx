import ErrorBoundary from "./components/ErrorBoundary";
import HomeV2 from "./features/home/HomeV2";
import "./App.css";

function App() {
  return (
    <ErrorBoundary>
      <a href="#main-content" className="nc-skip-link">
        Skip to content
      </a>
      <HomeV2 />
    </ErrorBoundary>
  );
}

export default App;
