import { useState, useRef, useEffect, useCallback } from "preact/hooks";
import { FISH_SPECIES } from "../constants/homelabData";

const FISH_MSGS = [
  "*nom nom* 🍣 Fresh salmon nigiri.",
  "*chew chew* 🍣 Another piece, can't stop.",
  "*burp* 🍣 That's all the fish, belly's full.",
];

export function useSushiFish() {
  const [fishIndex, setFishIndex] = useState(0);
  const [fishWiggling, setFishWiggling] = useState(false);
  const [sushiEats, setSushiEats] = useState(0);
  const [fishNotice, setFishNotice] = useState("");

  const fishIndexRef = useRef(0);
  const sushiEatsRef = useRef(0);
  const fishTimerRef = useRef(null);
  const wiggleTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (fishTimerRef.current) clearTimeout(fishTimerRef.current);
      if (wiggleTimerRef.current) clearTimeout(wiggleTimerRef.current);
    };
  }, []);

  const handleFishClick = useCallback(() => {
    setFishWiggling(true);
    if (wiggleTimerRef.current) clearTimeout(wiggleTimerRef.current);
    wiggleTimerRef.current = setTimeout(() => setFishWiggling(false), 400);

    const isLast = fishIndexRef.current >= FISH_SPECIES.length - 1;
    if (isLast) {
      const nextEats = sushiEatsRef.current + 1;
      sushiEatsRef.current = nextEats;
      setSushiEats(nextEats);
      setFishNotice(FISH_MSGS[(nextEats - 1) % FISH_MSGS.length]);

      if (fishTimerRef.current) {
        clearTimeout(fishTimerRef.current);
      }
      fishTimerRef.current = setTimeout(() => {
        setFishNotice("");
      }, 5000);
      return;
    }

    const nextIndex = Math.min(FISH_SPECIES.length - 1, fishIndexRef.current + 1);
    fishIndexRef.current = nextIndex;
    setFishIndex(nextIndex);
  }, []);

  return {
    fishIndex,
    fishWiggling,
    sushiEats,
    fishNotice,
    handleFishClick,
  };
}
