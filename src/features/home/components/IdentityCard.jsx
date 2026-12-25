import { useState } from "preact/hooks";
import { PERSON_TAGS } from "../constants/homelabData";
import avatar224 from "../../../assets/avatar-224.png";
import avatar448 from "../../../assets/avatar-448.png";
import avatar224Webp from "../../../assets/avatar-224.webp";
import avatar448Webp from "../../../assets/avatar-448.webp";

const IdentityCard = ({ isSudo }) => {
  const [tagIndex, setTagIndex] = useState(0);
  const [showAlias, setShowAlias] = useState(false);
  const currentTagText = isSudo
    ? "OPERATOR"
    : PERSON_TAGS[tagIndex % PERSON_TAGS.length];

  const handleTagClick = () => {
    setTagIndex((prev) => (prev + 1) % PERSON_TAGS.length);
  };

  const handleNameClick = () => {
    setShowAlias((prev) => !prev);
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
            <span className="nc-prompt-glyph">&gt;</span> whoami {isSudo ? "--elevated" : ""}
          </h2>
        </div>
        <span className={`nc-card-status ${isSudo ? "nc-status-root" : ""}`}>
          {isSudo
            ? "uid=0(root) gid=0(root) [SUPERUSER]"
            : "uid=1001(nnt) gid=1001(nnt)"}
        </span>
      </header>
      <div className="nc-card-body">
        <div className="nc-profile-layout">
          <div className={`nc-avatar-frame ${isSudo ? "is-root" : ""}`}>
            {isSudo && <span className="nc-avatar-root-badge"># ROOT</span>}
            <picture>
              <source
                type="image/webp"
                srcSet={`${avatar224Webp} 1x, ${avatar448Webp} 2x`}
              />
              <img
                src={avatar224}
                srcSet={`${avatar448} 2x`}
                alt="Thien Nguyen - profile photo"
                width="88"
                height="88"
                fetchpriority="high"
              />
            </picture>
          </div>

          <div className="nc-profile-text">
            <div className="nc-profile-heading">
              <h3 className="nc-profile-name">
                <button
                  type="button"
                  className="nc-profile-name-btn"
                  onClick={handleNameClick}
                  title="Click to toggle handle! 🐧"
                  aria-label={`${showAlias ? "sudo-Penguin-Lalala" : "Thien Nguyen"} — toggle handle`}
                >
                  <span key={showAlias ? "alias" : "name"} className="nc-swap-text">
                    {showAlias ? "sudo-Penguin-Lalala" : "Thien Nguyen"}
                  </span>
                </button>
              </h3>
              {isSudo ? (
                <span className="nc-tag nc-tag-root">OPERATOR</span>
              ) : (
                <button
                  type="button"
                  className="nc-tag nc-tag-accent nc-tag-interactive"
                  onClick={handleTagClick}
                  title="Click to cycle titles!"
                  aria-label={`${currentTagText} — cycle title`}
                  aria-live="polite"
                >
                  <span key={tagIndex} className="nc-swap-text">
                    {currentTagText}
                  </span>
                </button>
              )}
            </div>
            <p className="nc-profile-bio">
              I self-host everything just so I have someone to blame when it breaks at 2 AM. Spoiler: it&apos;s always me. (and somehow always DNS.)
            </p>
            {isSudo && (
              <div className="nc-tag-list">
                <span className="nc-tag nc-tag-root"># SUDOER</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IdentityCard;
