import { useState, useRef, useEffect, useCallback } from "preact/hooks";
import { QUICK_COMMANDS } from "../constants/homelabData";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);

const SudoBanner = ({
  handleExitSudo,
  isExecuting,
  executingCmd,
  executeCommand,
  rootOutput,
  setRootOutput,
}) => {
  const chipsRef = useRef(null);
  const [cmdInput, setCmdInput] = useState("");
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollIndicators = useCallback(() => {
    const el = chipsRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const hasLeft = scrollLeft > 2;
    const hasRight = scrollLeft + clientWidth < scrollWidth - 2;
    setCanScrollLeft((prev) => (prev !== hasLeft ? hasLeft : prev));
    setCanScrollRight((prev) => (prev !== hasRight ? hasRight : prev));
  }, []);

  useEffect(() => {
    updateScrollIndicators();
    const el = chipsRef.current;
    let observer = null;

    if (el && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(updateScrollIndicators);
      observer.observe(el);
    }

    window.addEventListener("resize", updateScrollIndicators);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", updateScrollIndicators);
    };
  }, [updateScrollIndicators]);

  const handleArrowScroll = (direction) => {
    const el = chipsRef.current;
    if (!el) return;
    const distance = el.clientWidth * 0.7;
    const delta = direction === "left" ? -distance : distance;
    if (typeof el.scrollBy === "function") {
      el.scrollBy({
        left: delta,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    } else {
      el.scrollLeft += delta;
    }
  };

  const onFormSubmit = (e) => {
    e?.preventDefault();
    if (executeCommand) {
      const cmd = cmdInput.trim();
      if (!cmd || isExecuting) return;
      setCmdInput("");
      executeCommand(cmd);
    }
  };

  return (
    <div className="nc-sudo-banner">
      <div className="nc-sudo-banner-inner">
        <div className="nc-card-head-left">
          <div className="nc-window-controls" aria-hidden="true">
            <span className="nc-win-dot nc-win-close" />
            <span className="nc-win-dot nc-win-min" />
            <span className="nc-win-dot nc-win-max" />
          </div>
          <span className="nc-sudo-badge"># root@reactor</span>
        </div>
        <button
          type="button"
          className="nc-btn nc-btn-danger nc-btn-exit"
          onClick={handleExitSudo}
          aria-label="Exit root mode"
        >
          exit [✕]
        </button>
      </div>

      {/* Root Command Line & Quick Chips */}
      <div className="nc-root-cli">
        <form onSubmit={onFormSubmit} className="nc-root-cmd-line">
          <span className="nc-root-prompt">
            <span className="nc-user-root">root@reactor</span>:<span className="nc-path">~</span>#
          </span>
          <input
            type="text"
            name="cmd"
            value={cmdInput}
            onInput={(e) => setCmdInput(e.currentTarget.value)}
            placeholder="type command (try: help, uname -a, fastfetch, free -h, ls)…"
            className="nc-root-cmd-input"
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            enterKeyHint="go"
            spellCheck="false"
            readOnly={isExecuting}
            aria-label="Terminal command input"
          />
          <button
            type="submit"
            className="nc-btn nc-btn-danger nc-btn-run"
            disabled={isExecuting}
            aria-label="Execute command"
          >
            {isExecuting ? "…" : "run ↵"}
          </button>
        </form>

        <div className="nc-root-chips-row">
          <span className="nc-root-chips-label">quick:</span>
          <div className="nc-root-chips-carousel">
            <button
              type="button"
              className={`nc-chips-arrow nc-chips-arrow-left ${canScrollLeft ? "is-active" : ""}`}
              onClick={() => handleArrowScroll("left")}
              disabled={!canScrollLeft}
              aria-label="Scroll commands left"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <div
              className="nc-root-chips"
              ref={chipsRef}
              onScroll={updateScrollIndicators}
            >
              {QUICK_COMMANDS.map((item) => (
                <button
                  key={item.cmd}
                  type="button"
                  className="nc-cmd-chip"
                  disabled={isExecuting}
                  onClick={() => executeCommand(item.cmd)}
                  aria-label={`Run ${item.cmd} command`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              className={`nc-chips-arrow nc-chips-arrow-right ${canScrollRight ? "is-active" : ""}`}
              onClick={() => handleArrowScroll("right")}
              disabled={!canScrollRight}
              aria-label="Scroll commands right"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isExecuting && (
        <div className="nc-root-executing" role="status" aria-live="polite">
          <svg
            className="nc-spinner-glyph"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
          <span>{`Executing: ${executingCmd}…`}</span>
        </div>
      )}

      {!isExecuting && rootOutput && (
        <div
          className="nc-root-output"
          role="region"
          aria-label="Terminal output"
          aria-live="polite"
          tabIndex={0}
        >
          <div className="nc-root-output-head">
            <span className="nc-root-output-title">
              [TERMINAL OUTPUT]
            </span>
            <button
              type="button"
              className="nc-btn nc-btn-clear"
              onClick={() => setRootOutput("")}
              aria-label="Clear terminal output"
            >
              clear ✕
            </button>
          </div>
          <pre className="nc-pre-output">{rootOutput}</pre>
        </div>
      )}
    </div>
  );
};

export default SudoBanner;
