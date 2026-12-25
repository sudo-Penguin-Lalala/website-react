import { useState } from "preact/hooks";
import Icon from "../../../components/Icon";
import { useLogoSpin } from "../hooks/useLogoSpin";

const TerminalFooter = () => {
  const [viewsFailed, setViewsFailed] = useState(false);
  const {
    spinDeg,
    spinCount,
    isSpinBadgeVisible,
    isSpinBadgeLeaving,
    copied,
    handleSpinLogo,
    copyReceipt,
    getSpinAchievement,
  } = useLogoSpin();

  const achievement = getSpinAchievement(spinCount);

  return (
    <footer className="nc-footer">
      <div className="nc-footer-copy">
        <button
          type="button"
          className="nc-footer-logo-btn"
          onClick={handleSpinLogo}
          title="Click to spin logo :D"
          aria-label={`NNT logo, spun ${spinCount} times`}
        >
          <span
            className="nc-footer-logo-icon"
            style={{ transform: `rotate(${spinDeg}deg)` }}
          >
            <Icon name="nnt" width="22" height="22" />
          </span>
        </button>
        <span>© 2026 Thien Nguyen</span>
        {isSpinBadgeVisible && (
          <button
            type="button"
            className={`nc-spin-badge ${isSpinBadgeLeaving ? "is-leaving" : ""} ${copied ? "is-copied" : ""}`}
            onClick={() => copyReceipt()}
            title="Tap to copy"
            aria-label={
              copied
                ? "Copied!"
                : `Achieved ${achievement.badge}: ${achievement.title}. Tap to copy.`
            }
            aria-live="polite"
          >
            <span aria-hidden="true">
              {copied ? (
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="nc-spin-copy-icon"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
              ) : (
                achievement.icon
              )}
            </span>
            <span className="nc-spin-wh">
              [{spinCount}, {achievement.wh}]
            </span>
            <span className="nc-spin-tier">
              {achievement.badge}
            </span>
            <span>{copied ? "Copied!" : achievement.title}</span>
          </button>
        )}
      </div>
      <div className="nc-footer-right">
        {!viewsFailed && (
          <span className="nc-footer-views">
            <img
              src="https://views.nnt25.io.vn/"
              alt="Visitor count"
              width="880"
              height="62"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setViewsFailed(true)}
            />
          </span>
        )}
        <a
          href="https://github.com/sudo-Penguin-Lalala/website-react"
          target="_blank"
          rel="noopener noreferrer"
          className="nc-footer-repo-link"
          aria-label="View website source code on GitHub"
        >
          <Icon name="github" width="16" height="16" />
          <span>[source: website-react ↗]</span>
        </a>
      </div>
    </footer>
  );
};

export default TerminalFooter;
