import { useState, useRef, useEffect, useCallback } from "preact/hooks";
import { copyText } from "../../../utils/clipboard";

const LIFETIME_KEY = "nnt:power_lifetime";
const RECORD_KEY = "nnt:power_record";

export function getSpinAchievement(count) {
  if (count >= 1000) {
    return {
      badge: "PERPETUAL",
      icon: "☢️",
      wh: "~1.5 kWh",
      title: "Perpetual motion",
    };
  }
  if (count >= 500) {
    return {
      badge: "OVERLOAD",
      icon: "🔥",
      wh: "~750 Wh",
      title: "Overheated bearings",
    };
  }
  if (count >= 300) {
    return {
      badge: "MAX",
      icon: "🔋",
      wh: "~450 Wh",
      title: "Enough to charge e-scooter",
    };
  }
  if (count >= 200) {
    return {
      badge: "Lv.6",
      icon: "🗄️",
      wh: "~300 Wh",
      title: "Powering Mini-PC at 100% CPU",
    };
  }
  if (count >= 100) {
    return {
      badge: "Lv.5",
      icon: "📡",
      wh: "~150 Wh",
      title: "Keeping Wi-Fi alive for 15m",
    };
  }
  if (count >= 50) {
    return {
      badge: "Lv.4",
      icon: "🖥️",
      wh: "~75 Wh",
      title: "Booting Raspberry Pi 4",
    };
  }
  if (count >= 20) {
    return {
      badge: "Lv.3",
      icon: "💡",
      wh: "~30 Wh",
      title: "Lighting 5W bulb",
    };
  }
  if (count >= 5) {
    return {
      badge: "Lv.2",
      icon: "⚡",
      wh: "~7.5 Wh",
      title: "Keeping CMOS alive",
    };
  }
  return {
    badge: "Lv.1",
    icon: "🌀",
    wh: "~1.5 Wh",
    title: "Powering mouse LED",
  };
}

function readStoredInt(key) {
  try {
    return Math.max(0, parseInt(localStorage.getItem(key) || "0", 10) || 0);
  } catch (err) {
    console.warn(`LocalStorage read failed for ${key}:`, err);
    return 0;
  }
}

function writeStoredInt(key, value) {
  try {
    localStorage.setItem(key, String(value));
  } catch (err) {
    console.warn(`LocalStorage save failed for ${key}:`, err);
  }
}

export function readPowerStats() {
  return {
    lifetime: readStoredInt(LIFETIME_KEY),
    record: readStoredInt(RECORD_KEY),
  };
}

export function useLogoSpin() {
  const [initialStats] = useState(readPowerStats);

  const [spinDeg, setSpinDeg] = useState(0);
  const [spinCount, setSpinCount] = useState(0);
  const [lifetimeSpins, setLifetimeSpins] = useState(initialStats.lifetime);
  const [bestRecord, setBestRecord] = useState(initialStats.record);

  const [isSpinBadgeVisible, setIsSpinBadgeVisible] = useState(false);
  const [isSpinBadgeLeaving, setIsSpinBadgeLeaving] = useState(false);
  const [copied, setCopied] = useState(false);

  const isMountedRef = useRef(true);
  const spinCountRef = useRef(0);
  const lifetimeRef = useRef(initialStats.lifetime);
  const bestRecordRef = useRef(initialStats.record);
  const spinIdleTimerRef = useRef(null);
  const spinResetTimerRef = useRef(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (spinIdleTimerRef.current) clearTimeout(spinIdleTimerRef.current);
      if (spinResetTimerRef.current) clearTimeout(spinResetTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const scheduleBadgeDismiss = useCallback(() => {
    if (spinIdleTimerRef.current) clearTimeout(spinIdleTimerRef.current);
    if (spinResetTimerRef.current) clearTimeout(spinResetTimerRef.current);

    spinIdleTimerRef.current = setTimeout(() => {
      setIsSpinBadgeLeaving(true);
      spinResetTimerRef.current = setTimeout(() => {
        setIsSpinBadgeVisible(false);
        setIsSpinBadgeLeaving(false);
        setCopied(false);
        spinCountRef.current = 0;
        setSpinCount(0);
      }, 450);
    }, 5000);
  }, []);

  const handleSpinLogo = useCallback(() => {
    const nextCount = spinCountRef.current + 1;
    spinCountRef.current = nextCount;
    setSpinDeg((prev) => prev + 720);
    setSpinCount(nextCount);
    setIsSpinBadgeVisible(true);
    setIsSpinBadgeLeaving(false);

    const nextLife = lifetimeRef.current + 1;
    lifetimeRef.current = nextLife;
    writeStoredInt(LIFETIME_KEY, nextLife);
    setLifetimeSpins(nextLife);

    if (nextCount > bestRecordRef.current) {
      bestRecordRef.current = nextCount;
      writeStoredInt(RECORD_KEY, nextCount);
      setBestRecord(nextCount);
    }

    scheduleBadgeDismiss();
  }, [scheduleBadgeDismiss]);

  const copyReceipt = useCallback(() => {
    const count = spinCountRef.current;
    const ach = getSpinAchievement(count);
    const text = `Spun logo ${count} times (${ach.wh}) on nnt25.io.vn: [${ach.badge}] ${ach.title}.`;

    copyText(text)
      .then(() => {
        if (!isMountedRef.current) return;
        setCopied(true);
        setIsSpinBadgeLeaving(false);
        if (spinCountRef.current > 0) {
          scheduleBadgeDismiss();
        }
        if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
        copyTimerRef.current = setTimeout(() => {
          if (isMountedRef.current) setCopied(false);
        }, 2000);
      })
      .catch((err) => {
        console.warn("Clipboard copy failed for spin receipt:", err);
      });
  }, [scheduleBadgeDismiss]);

  return {
    spinDeg,
    spinCount,
    lifetimeSpins,
    bestRecord,
    isSpinBadgeVisible,
    isSpinBadgeLeaving,
    copied,
    handleSpinLogo,
    copyReceipt,
    getSpinAchievement,
  };
}
