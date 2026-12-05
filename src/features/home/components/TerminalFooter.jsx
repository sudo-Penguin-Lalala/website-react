import Icon from "../../../components/Icon";
import { useLogoSpin } from "../hooks/useLogoSpin";

const TerminalFooter = ({ isVi }) => {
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

  const achievement = getSpinAchievement(spinCount, isVi);

  return (
    <footer className="nc-footer">
      <div className="nc-footer-copy">
        <button
          type="button"
          className="nc-footer-logo-btn"
          onClick={handleSpinLogo}
          title={isVi ? "Bấm để quay logo chơi :D" : "Click to spin logo :D"}
          aria-label={
            isVi
              ? `Logo NNT, đã quay ${spinCount} vòng`
              : `NNT logo, spun ${spinCount} times`
          }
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
            onClick={() => copyReceipt(isVi)}
            title={isVi ? "Chạm để sao chép kết quả" : "Tap to copy"}
            aria-label={
              copied
                ? (isVi ? "Đã chép!" : "Copied!")
                : (isVi
                  ? `Đạt ${achievement.badge}: ${achievement.title}. Chạm để sao chép.`
                  : `Achieved ${achievement.badge}: ${achievement.title}. Tap to copy.`)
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
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ verticalAlign: "middle" }}
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
              ) : (
                achievement.icon
              )}
            </span>
            <span style={{ opacity: 0.8 }}>
              [{spinCount}, {achievement.wh}]
            </span>
            <span style={{ color: "var(--accent)", fontWeight: 700 }}>
              {achievement.badge}
            </span>
            <span>
              {copied
                ? (isVi ? "Đã chép!" : "Copied!")
                : achievement.title}
            </span>
          </button>
        )}
      </div>
      <div>
        <a
          href="https://github.com/sudo-Penguin-Lalala/website-react"
          target="_blank"
          rel="noopener noreferrer"
          className="nc-footer-repo-link"
          aria-label={
            isVi
              ? "Xem mã nguồn trang web trên GitHub"
              : "View website source code on GitHub"
          }
        >
          <Icon name="github" width="16" height="16" />
          <span>[source: website-react ↗]</span>
        </a>
      </div>
    </footer>
  );
};

export default TerminalFooter;
