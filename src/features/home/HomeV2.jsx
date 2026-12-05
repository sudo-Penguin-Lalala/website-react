import { useEffect, useRef } from "preact/hooks";
import { useI18n } from "../../i18n/useI18n";
import { useTerminalShell } from "./hooks/useTerminalShell";

import BrandHeader from "./components/BrandHeader";
import SudoBanner from "./components/SudoBanner";
import IdentityCard from "./components/IdentityCard";
import FastfetchCard from "./components/FastfetchCard";
import ServicesGrid from "./components/ServicesGrid";
import TerminalFooter from "./components/TerminalFooter";

import "./styles/HomeV2.css";

const HomeV2 = ({ navigate, preloadBlog }) => {
  const { lang, t, toggle } = useI18n();
  const isVi = lang === "vi";

  const {
    isSudo,
    sudoHint,
    handleBrandClick,
    handleExitSudo,
    rootOutput,
    setRootOutput,
    isExecuting,
    executingCmd,
    executeCommand,
  } = useTerminalShell(isVi, navigate);

  const isSudoRef = useRef(isSudo);
  isSudoRef.current = isSudo;

  // Tactile Keyboard Shortcuts: 'l' for lang, 'Esc' to exit root
  useEffect(() => {
    const handleKeyDown = (e) => {
      const activeTag = document.activeElement?.tagName?.toLowerCase();
      if (
        activeTag === "input" ||
        activeTag === "textarea" ||
        document.activeElement?.isContentEditable
      ) {
        if (e.key === "Escape") {
          document.activeElement.blur();
        }
        return;
      }

      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) {
        return;
      }

      if (e.key === "l" || e.key === "L") {
        toggle?.();
      } else if (e.key === "Escape") {
        if (isSudoRef.current) {
          handleExitSudo?.();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggle, handleExitSudo]);

  return (
    <div className="nc-term" data-theme="nord">
      <main id="main-content" className="nc-container">
        <BrandHeader
          isSudo={isSudo}
          handleBrandClick={handleBrandClick}
          sudoHint={sudoHint}
          toggle={toggle}
          flag={t.flag}
          isVi={isVi}
          languageToggleAria={t.languageToggleAria}
          navigate={navigate}
          preloadBlog={preloadBlog}
        />

        {isSudo && (
          <SudoBanner
            handleExitSudo={handleExitSudo}
            isExecuting={isExecuting}
            executingCmd={executingCmd}
            executeCommand={executeCommand}
            rootOutput={rootOutput}
            setRootOutput={setRootOutput}
            isVi={isVi}
          />
        )}

        <IdentityCard
          isSudo={isSudo}
          isVi={isVi}
          profileName={t.profile.name}
        />

        <FastfetchCard isSudo={isSudo} isVi={isVi} />

        <ServicesGrid isSudo={isSudo} isVi={isVi} />

        <TerminalFooter isVi={isVi} />
      </main>
    </div>
  );
};

export default HomeV2;
