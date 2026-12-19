"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Props = {
  onFinish: () => void;
};

export default function Preloader({ onFinish }: Props) {
  const loaderRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const dynamicRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const onFinishRef = useRef(onFinish);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    const loader = loaderRef.current;
    const textEl = textRef.current;
    const dotEl = dotRef.current;
    const dynamicEl = dynamicRef.current;
    const cursorEl = cursorRef.current;

    if (!loader || !textEl || !dotEl || !dynamicEl || !cursorEl) return;

    gsap.registerPlugin(ScrollTrigger);

    if (window.scrollY < 2100) {
      window.lenis?.stop();
      document.body.classList.add("overflow-y-hidden");
    }

    const ctx = gsap.context(() => {
      const finalText = "Hello";
      const state = { index: 0 };

      const tl = gsap.timeline({
        onComplete: () => {
          document.body.classList.remove("overflow-y-hidden");
          window.lenis?.start();
          ScrollTrigger.refresh();
          setLoading(false);
          onFinishRef.current();
        },
      });

      tl.fromTo(
        textEl,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }
      )
        .to(state, {
          index: finalText.length,
          duration: 0.9,
          ease: `steps(${finalText.length})`,
          onUpdate: () => {
            dynamicEl.textContent = finalText.slice(0, Math.floor(state.index));
          },
        })
        .to(cursorEl, {
          opacity: 0,
          repeat: 3,
          yoyo: true,
          duration: 0.18,
        })
        .to(
          [dynamicEl, cursorEl],
          {
            opacity: 0,
            duration: 0.25,
            ease: "power2.out",
          },
          "+=0.05"
        )
        .to(
          dotEl,
          {
            scale: 240,
            duration: 0.95,
            ease: "power4.inOut",
          },
          "-=0.1"
        )
        .to(
          loader,
          {
            opacity: 0,
            duration: 0.45,
            ease: "power2.out",
          },
          "-=0.2"
        );
    }, loaderRef);

    return () => {
      ctx.revert();
      document.body.classList.remove("overflow-y-hidden");
      window.lenis?.start();
    };
  }, []);

  if (!loading) return null;

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 bg-black z-9999 flex items-center justify-center overflow-hidden"
    >
      <div
        ref={textRef}
        className="text-white text-5xl md:text-6xl font-medium flex items-center"
      >
        <span
          ref={dotRef}
          className="inline-block w-3 h-3 rounded-full bg-white mr-3 will-change-transform"
        />
        <span ref={dynamicRef} className="dynamic" />
        <span ref={cursorRef} className="cursor -translate-y-0.5 ml-0.5">
          |
        </span>
      </div>
    </div>
  );
}
