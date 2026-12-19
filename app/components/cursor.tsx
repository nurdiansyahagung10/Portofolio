"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useEffect, useState } from "react";

type CursorState = {
  hovered: boolean;
  isBlob: boolean;
  text: string;
};

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [cursor, setCursor] = useState<CursorState>({
    hovered: false,
    isBlob: false,
    text: "",
  });

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const springConfig = { stiffness: 550, damping: 32, mass: 0.4 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      rawX.set(e.clientX - 12);
      rawY.set(e.clientY - 12);
      setVisible((prev) => (prev ? prev : true));
    };

    const handleLeaveWindow = () => {
      setVisible(false);
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    const handleOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        ".hover-target"
      );
      if (!target) return;
      setCursor({
        hovered: true,
        isBlob: target.classList.contains("hover-blob"),
        text: target.dataset.cursorText || "",
      });
    };

    const handleOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        ".hover-target"
      );
      if (!target) return;
      const related = (e.relatedTarget as HTMLElement | null)?.closest?.(
        ".hover-target"
      );
      if (related === target) return;
      setCursor({ hovered: false, isBlob: false, text: "" });
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeaveWindow);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);
    document.addEventListener("mouseover", handleOver);
    document.addEventListener("mouseout", handleOut);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeaveWindow);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseout", handleOut);
    };
  }, [rawX, rawY]);

  const targetScale = pressed
    ? 0.75
    : cursor.hovered
      ? cursor.isBlob
        ? 1.5
        : 0.45
      : 1;

  return (
    <>
      {/* Cursor circle ONLY gets mix-blend-difference */}
      <motion.div
        aria-hidden="true"
        style={{ x, y }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className="pointer-events-none md:block hidden fixed left-0 top-0 z-9999 mix-blend-difference"
      >
        <motion.div
          animate={{ scale: targetScale }}
          transition={{ type: "spring", stiffness: 450, damping: 24 }}
          className="h-6 w-6 rounded-full border-2 border-white will-change-transform"
        />
      </motion.div>

      {/* Cursor label pill rendered normally without color inversion */}
      <motion.div
        aria-hidden="true"
        style={{ x, y }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className="pointer-events-none md:flex hidden fixed left-0 top-0 z-9999 h-6 items-center"
      >
        <AnimatePresence>
          {cursor.hovered && cursor.text && (
            <motion.span
              key={cursor.text}
              initial={{ opacity: 0, x: -6, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -4, scale: 0.92 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="ml-9 whitespace-nowrap rounded-full bg-stone-950/90 px-3 py-1 text-xs font-medium text-white backdrop-blur-md border border-white/15 shadow-[0_6px_20px_rgba(0,0,0,0.2)]"
            >
              {cursor.text}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
