import { useState, useRef, useEffect } from "preact/hooks";
import Icon from "../../../components/Icon";
import { getContactEmail } from "../../../config/links";

const ServicesGrid = ({ isSudo }) => {
  const [copiedDiscord, setCopiedDiscord] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const timersRef = useRef({ discord: null, email: null });
  const contactEmail = getContactEmail();

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      if (timers.discord) clearTimeout(timers.discord);
      if (timers.email) clearTimeout(timers.email);
    };
  }, []);

  const copyWithFeedback = (e, text, setCopied, timerKey, label) => {
    e?.preventDefault();
    if (!navigator.clipboard?.writeText) return;
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopied(true);
        if (timersRef.current[timerKey]) clearTimeout(timersRef.current[timerKey]);
        timersRef.current[timerKey] = setTimeout(() => setCopied(false), 2000);
      })
      .catch((err) => {
        console.warn(`Clipboard write failed for ${label}:`, err);
      });
  };

  const handleCopyDiscord = (e) =>
    copyWithFeedback(e, "nnt2589", setCopiedDiscord, "discord", "Discord");

  const handleCopyEmail = (e) =>
    copyWithFeedback(e, contactEmail, setCopiedEmail, "email", "Email");

  const handleCellMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section className={`nc-card ${isSudo ? "is-root-card" : ""}`}>
      <header className="nc-card-head">
        <div className="nc-card-head-left">
          <div className="nc-window-controls" aria-hidden="true">
            <span className="nc-win-dot nc-win-close" />
            <span className="nc-win-dot nc-win-min" />
            <span className="nc-win-dot nc-win-max" />
          </div>
          <h2 className="nc-card-title">
            <span className="nc-prompt-glyph">&gt;</span> projects_and_connect {isSudo ? "--root-access" : ""}
          </h2>
        </div>
      </header>
      <div className="nc-card-body">
        <div className="nc-services-grid">
          {/* 1. NetCheck */}
          <a
            href="https://netcheck.nnt25.io.vn/"
            target="_blank"
            rel="noopener noreferrer"
            className="nc-service-cell nc-service-cell-netcheck"
            onMouseMove={handleCellMouseMove}
            aria-label="NetCheck - Network diagnostics tool"
          >
            <div className="nc-service-top">
              <div className="nc-service-icon">
                <Icon name="netcheck" width="22" height="22" />
              </div>
            </div>
            <h3 className="nc-service-name">
              <span>NetCheck</span>
              <span className="nc-arrow" aria-hidden="true">↗</span>
            </h3>
            <div className="nc-service-desc">
              DNS, ping, traceroute, ports all on one page. Built to prove it really WAS DNS this time.
            </div>
            <div className="nc-service-footer">
              <span>netcheck.nnt25.io.vn</span>
              <span className="nc-svc-action-label">[open ↵]</span>
            </div>
          </a>

          {/* 2. Steam */}
          <a
            href="https://steamcommunity.com/id/nnt2589/"
            target="_blank"
            rel="noopener noreferrer"
            className="nc-service-cell nc-service-cell-steam"
            onMouseMove={handleCellMouseMove}
            aria-label="Steam - NNT's gaming profile"
          >
            <div className="nc-service-top">
              <div className="nc-service-icon">
                <Icon name="steam" width="22" height="22" />
              </div>
            </div>
            <h3 className="nc-service-name">
              <span>Steam</span>
              <span className="nc-arrow" aria-hidden="true">↗</span>
            </h3>
            <div className="nc-service-desc">
              A backlog of games bought on sale and never launched. Add me if you want to play.
            </div>
            <div className="nc-service-footer">
              <span>steamcommunity.com/id/nnt2589</span>
              <span className="nc-svc-action-label">[open ↗]</span>
            </div>
          </a>

          {/* 3. MeTube */}
          <a
            href="https://metube.nnt25.io.vn/"
            target="_blank"
            rel="noopener noreferrer"
            className="nc-service-cell nc-service-cell-metube"
            onMouseMove={handleCellMouseMove}
            aria-label="MeTube - Video downloader"
          >
            <div className="nc-service-top">
              <div className="nc-service-icon">
                <Icon name="metube" width="22" height="22" />
              </div>
            </div>
            <h3 className="nc-service-name">
              <span>MeTube</span>
              <span className="nc-arrow" aria-hidden="true">↗</span>
            </h3>
            <div className="nc-service-desc">
              Paste a YouTube, TikTok, or Facebook link and yoink the video cleanly. Zero shady popup ads.
            </div>
            <div className="nc-service-footer">
              <span>metube.nnt25.io.vn</span>
              <span className="nc-svc-action-label">[download ↵]</span>
            </div>
          </a>

          {/* 4. GitHub */}
          <a
            href="https://github.com/sudo-Penguin-Lalala"
            target="_blank"
            rel="noopener noreferrer"
            className="nc-service-cell nc-service-cell-github"
            onMouseMove={handleCellMouseMove}
            aria-label="GitHub - NNT's code repositories"
          >
            <div className="nc-service-top">
              <div className="nc-service-icon">
                <Icon name="github" width="22" height="22" />
              </div>
            </div>
            <h3 className="nc-service-name">
              <span>GitHub</span>
              <span className="nc-arrow" aria-hidden="true">↗</span>
            </h3>
            <div className="nc-service-desc">
              Open-source stuff and weekend code experiments. Some work, some barely made it past Monday.
            </div>
            <div className="nc-service-footer">
              <span>github.com/sudo-Penguin-Lalala</span>
              <span className="nc-svc-action-label">[browse repos ↗]</span>
            </div>
          </a>

          {/* 5. Discord */}
          <div
            className="nc-service-cell nc-service-cell-discord"
            onMouseMove={handleCellMouseMove}
          >
            <div className="nc-service-top">
              <div className="nc-service-icon">
                <Icon name="discord" width="22" height="22" />
              </div>
            </div>
            <h3 className="nc-service-name">
              <span>Discord</span>
            </h3>
            <div className="nc-service-desc">
              <strong className="nc-svc-highlight">nnt2589</strong>
              <p>
                Fastest way to find me. Drop a DM, I&apos;m probably online breaking a config anyway.
              </p>
            </div>
            <div className="nc-service-footer nc-service-footer-actions">
              <button
                type="button"
                className={`nc-btn nc-svc-action-btn nc-svc-copy-btn nc-svc-copy-discord ${
                  copiedDiscord ? "is-copied" : ""
                }`}
                onClick={handleCopyDiscord}
                aria-label={
                  copiedDiscord
                    ? "Copied Discord username"
                    : "Copy Discord username nnt2589"
                }
                aria-live="polite"
              >
                {copiedDiscord ? "✓ copied" : "copy username"}
              </button>
              <a
                href="https://discord.com/users/873873496814538803"
                target="_blank"
                rel="noopener noreferrer"
                className="nc-btn nc-btn-accent nc-svc-action-btn nc-svc-btn-discord"
                aria-label="Open direct message with nnt2589 on Discord"
              >
                open dm ↗
              </a>
            </div>
          </div>

          {/* 6. Email */}
          <div
            className="nc-service-cell nc-service-cell-email"
            onMouseMove={handleCellMouseMove}
          >
            <div className="nc-service-top">
              <div className="nc-service-icon">
                <Icon name="nnt" width="22" height="22" />
              </div>
            </div>
            <h3 className="nc-service-name">
              <span>Email</span>
            </h3>
            <div className="nc-service-desc">
              <strong className="nc-svc-highlight">{contactEmail}</strong>
              <p>
                For serious stuff that actually deserves an email. I check it daily (mostly).
              </p>
            </div>
            <div className="nc-service-footer nc-service-footer-actions">
              <button
                type="button"
                className={`nc-btn nc-svc-action-btn nc-svc-copy-btn nc-svc-copy-email ${
                  copiedEmail ? "is-copied" : ""
                }`}
                onClick={handleCopyEmail}
                aria-label={
                  copiedEmail
                    ? "Copied email address"
                    : `Copy email address ${contactEmail}`
                }
                aria-live="polite"
              >
                {copiedEmail ? "✓ copied" : "copy email"}
              </button>
              <a
                href={`mailto:${contactEmail}`}
                className="nc-btn nc-btn-accent nc-svc-action-btn nc-svc-btn-email"
                aria-label={`Send email to ${contactEmail}`}
              >
                send ↵
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
