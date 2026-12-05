import { lazy, Suspense, useEffect } from "preact/compat";
import ErrorBoundary from "./components/ErrorBoundary";
import { I18nProvider } from "./i18n/I18nProvider";
import HomeV2 from "./features/home/HomeV2";
import { useRouter } from "./hooks/useRouter";
import "./App.css";

const loadBlogList = () => import("./features/blog/components/BlogList");
const loadBlogPost = () => import("./features/blog/components/BlogPost");

const BlogList = lazy(loadBlogList);
const BlogPost = lazy(loadBlogPost);

function AppContent({ page, slug, navigate }) {
  const isHome = page !== "blog" && page !== "post";

  useEffect(() => {
    if (!isHome || typeof document === "undefined") return;
    document.documentElement.setAttribute("data-theme", "nord");
    document.documentElement.style.colorScheme = "dark";
    const meta = document.querySelector('meta[name="theme-color"]:not([media])');
    if (meta) meta.setAttribute("content", "#0e1217");
  }, [isHome]);

  return (
    <>
      <a href="#main-content" className="nc-skip-link">
        Skip to content
      </a>
      {page === "blog" && (
        <Suspense
          fallback={
            <div className="nc-loading-screen" role="status" aria-live="polite">
              <span>[loading blog…]</span>
            </div>
          }
        >
          <BlogList navigate={navigate} />
        </Suspense>
      )}
      {page === "post" && (
        <Suspense
          fallback={
            <div className="nc-loading-screen" role="status" aria-live="polite">
              <span>[loading post…]</span>
            </div>
          }
        >
          <BlogPost slug={slug} navigate={navigate} />
        </Suspense>
      )}
      {isHome && <HomeV2 navigate={navigate} preloadBlog={loadBlogList} />}
    </>
  );
}

function App() {
  const { page, slug, path, navigate } = useRouter();

  return (
    <ErrorBoundary resetKey={path}>
      <I18nProvider>
        <AppContent page={page} slug={slug} navigate={navigate} />
      </I18nProvider>
    </ErrorBoundary>
  );
}

export default App;
