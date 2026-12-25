import { useState, useRef, useEffect } from "preact/hooks";
import Icon from "../../../components/Icon";
import { getContactEmail } from "../../../config/links";
import { copyText } from "../../../utils/clipboard";

const LINK_SERVICES = [
  {
    id: "netcheck",
    name: "NetCheck",
    href: "https://netcheck.nnt25.io.vn/",
    ariaLabel: "NetCheck - Network diagnostics tool",
    desc: "DNS, ping, traceroute, ports all on one page. Built to prove it really WAS DNS this time.",
    host: "netcheck.nnt25.io.vn",
    action: "[open ↵]",
  },
  {
    id: "steam",
    name: "Steam",
    href: "https://steamcommunity.com/id/nnt2589/",
    ariaLabel: "Steam - NNT's gaming profile",
    desc: "A backlog of games bought on sale and never launched. Add me if you want to play.",
    host: "steamcommunity.com/id/nnt2589",
    action: "[open ↗]",
  },
  {
    id: "metube",
    name: "MeTube",
    href: "https://metube.nnt25.io.vn/",
    ariaLabel: "MeTube - Video downloader",
    desc: "Paste a YouTube, TikTok, or Facebook link and yoink the video cleanly. Zero shady popup ads.",
    host: "metube.nnt25.io.vn",
    action: "[download ↵]",
  },
  {
    id: "github",
    name: "GitHub",
    href: "https://github.com/sudo-Penguin-Lalala",
    ariaLabel: "GitHub - NNT's code repositories",
    desc: "Open-source stuff and weekend code experiments. Some work, some barely made it past Monday.",
    host: "github.com/sudo-Penguin-Lalala",
    action: "[browse repos ↗]",
  },
];

const ServicesGrid = ({ isSudo }) => {
  const [copiedDiscord, setCopiedDiscord] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const isMountedRef = useRef(true);
  const timersRef = useRef({ discord: null, email: null });
  const contactEmail = getContactEmail();

  useEffect(() => {
    isMountedRef.current = true;
    const timers = timersRef.current;
    return () => {
      isMountedRef.current = false;
      if (timers.discord) clearTimeout(timers.discord);
      if (timers.email) clearTimeout(timers.email);
    };
  }, []);

  const copyWithFeedback = (e, text, setCopied, timerKey, label) => {
    e?.preventDefault();
    copyText(text)
      .then(() => {
        if (!isMountedRef.current) return;
        setCopied(true);
        if (timersRef.current[timerKey]) clearTimeout(timersRef.current[timerKey]);
        timersRef.current[timerKey] = setTimeout(() => {
          if (isMountedRef.current) setCopied(false);
        }, 2000);
      })
      .catch((err) => {
        console.warn(`Clipboard write failed for ${label}:`, err);
      });
  };

  const handleCopyDiscord = (e) =>
    copyWithFeedback(e, "nnt2589", setCopiedDiscord, "discord", "Discord");

  const handleCopyEmail = (e) =>
    copyWithFeedback(e, contactEmail, setCopiedEmail, "email", "Email");

  const handleCellPointerMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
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
          {LINK_SERVICES.map((svc) => (
            <a
              key={svc.id}
              href={svc.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`nc-service-cell nc-service-cell-${svc.id}`}
              onPointerMove={handleCellPointerMove}
              aria-label={svc.ariaLabel}
            >
              <div className="nc-service-top">
                <div className="nc-service-icon">
                  <Icon name={svc.id} width="22" height="22" />
                </div>
              </div>
              <h3 className="nc-service-name">
                <span>{svc.name}</span>
                <span className="nc-arrow" aria-hidden="true">↗</span>
              </h3>
              <div className="nc-service-desc">{svc.desc}</div>
              <div className="nc-service-footer">
                <span>{svc.host}</span>
                <span className="nc-svc-action-label">{svc.action}</span>
              </div>
            </a>
          ))}

          {/* Discord */}
          <div
            className="nc-service-cell nc-service-cell-discord"
            onPointerMove={handleCellPointerMove}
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
                className="nc-btn nc-svc-action-btn nc-svc-btn-discord"
                aria-label="Open direct message with nnt2589 on Discord"
              >
                open dm ↗
              </a>
            </div>
          </div>

          {/* Email */}
          <div
            className="nc-service-cell nc-service-cell-email"
            onPointerMove={handleCellPointerMove}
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
                className="nc-btn nc-svc-action-btn nc-svc-btn-email"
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
