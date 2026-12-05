import { useState, useRef, useEffect, useCallback } from "preact/hooks";
import { FISH_SPECIES } from "../constants/homelabData";

const MSGS_VI = [
  "*nhai* 🍣 Cá thành sushi hồi rồi.",
  "*nhai tiếp* 🍣 Thêm miếng nữa, ăn dính phết.",
  "*ợ* 🍣 Hết cá rồi, no căng bụng.",
];

const MSGS_EN = [
  "*nom nom* 🍣 Fresh salmon nigiri.",
  "*chew chew* 🍣 Another piece, can't stop.",
  "*burp* 🍣 That's all the fish, belly's full.",
];

export function useSushiFish(isVi) {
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
      const msgList = isVi ? MSGS_VI : MSGS_EN;
      setFishNotice(msgList[(nextEats - 1) % msgList.length]);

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
  }, [isVi]);

  return {
    fishIndex,
    fishWiggling,
    sushiEats,
    fishNotice,
    handleFishClick,
  };
}
