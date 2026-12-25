import "@fontsource-variable/jetbrains-mono";
import { render } from "preact";
import App from "./App.jsx";

render(<App />, document.getElementById("root"));

// Unregister any previously installed service worker and purge its caches.
// Deferred to idle time so boot rendering is not blocked.
const cleanupLegacySwAndCaches = () => {
  if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
    try {
      navigator.serviceWorker.getRegistrations()
        .then((regs) => Promise.all(regs.map((reg) => reg.unregister())))
        .catch((err) => {
          console.warn("ServiceWorker unregistration failed:", err);
        });
    } catch (err) {
      console.warn("ServiceWorker getRegistrations failed:", err);
    }
  }

  if (typeof window !== "undefined" && "caches" in window) {
    try {
      caches.keys()
        .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
        .catch((err) => {
          console.warn("Cache deletion failed:", err);
        });
    } catch (err) {
      console.warn("Cache access failed:", err);
    }
  }
};

if (typeof window !== "undefined") {
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(cleanupLegacySwAndCaches, { timeout: 3000 });
  } else {
    setTimeout(cleanupLegacySwAndCaches, 1500);
  }
}
