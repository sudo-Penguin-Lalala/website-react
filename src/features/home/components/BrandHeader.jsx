const BrandHeader = ({
  isSudo,
  handleBrandClick,
  sudoHint,
  navigate,
  preloadBlog,
}) => {
  return (
    <header className="nc-hdr">
      <div className="nc-brand-wrap">
        <h1 className="nc-brand-title">
          <button
            type="button"
            className={`nc-brand-btn ${isSudo ? "is-sudo" : ""}`}
            onClick={handleBrandClick}
            aria-label={
              isSudo
                ? "NNT brand, root mode active"
                : "NNT brand, tap multiple times to escalate to root"
            }
            title={
              isSudo
                ? "Root mode active! Use 'exit' button to exit"
                : "Tap 5 times to escalate to root (sudo)"
            }
            translate="no"
          >
            <span className="nc-brand">
              <span className="nc-bracket">[</span>
              {isSudo ? (
                <span className="nc-brand-root">root#reactor</span>
              ) : (
                <span>NNT</span>
              )}
              <span className={`nc-cursor ${isSudo ? "nc-cursor-root" : ""}`}>_</span>
              <span className="nc-bracket">]</span>
            </span>
          </button>
        </h1>
        {sudoHint && (
          <span className="nc-sudo-hint" role="status" aria-live="polite">
            {sudoHint}
          </span>
        )}
      </div>

      <div className="nc-hdr-actions">
        <a
          href="/blog"
          className="nc-btn nc-blog-nav-btn"
          onMouseEnter={preloadBlog}
          onFocus={preloadBlog}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            if (navigate) {
              e.preventDefault();
              navigate("/blog");
            }
          }}
          aria-label="View NNT's blog"
          title="NNT's blog"
        >
          <span>blog</span>
        </a>
      </div>
    </header>
  );
};

export default BrandHeader;
