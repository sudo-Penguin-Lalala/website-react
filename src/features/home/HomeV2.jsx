import { useEffect, useRef } from "preact/hooks";
import { useTerminalShell } from "./hooks/useTerminalShell";

import BrandHeader from "./components/BrandHeader";
import SudoBanner from "./components/SudoBanner";
import IdentityCard from "./components/IdentityCard";
import FastfetchCard from "./components/FastfetchCard";
import ServicesGrid from "./components/ServicesGrid";
import TerminalFooter from "./components/TerminalFooter";

import "./styles/HomeV2.css";

const HomeV2 = ({ navigate, preloadBlog }) => {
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
  } = useTerminalShell(navigate);

  const isSudoRef = useRef(isSudo);
  isSudoRef.current = isSudo;

  // Tactile Keyboard Shortcut: 'Esc' to exit root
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

      if (e.key === "Escape" && isSudoRef.current) {
        handleExitSudo?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleExitSudo]);

  return (
    <div className="nc-term" data-theme="nord">
      <main id="main-content" className="nc-container">
        <BrandHeader
          isSudo={isSudo}
          handleBrandClick={handleBrandClick}
          sudoHint={sudoHint}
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
          />
        )}

        <IdentityCard isSudo={isSudo} />

        <FastfetchCard isSudo={isSudo} />

        <ServicesGrid isSudo={isSudo} />

        <TerminalFooter />
      </main>
    </div>
  );
};

export default HomeV2;
