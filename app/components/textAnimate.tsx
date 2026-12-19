"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Props = {
  text: string;
  start?: string;
  once?: boolean;
};

export default function TextAnimate({ text, start, once = true }: Props) {
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll<HTMLElement>(".word");
      if (!words.length) return;

      // Already scrolled above the viewport on mid-page refresh: keep visible
      if (el.getBoundingClientRect().bottom < 0) {
        gsap.set(words, { yPercent: 0, opacity: 1 });
        return;
      }

      gsap.set(words, { yPercent: 115, opacity: 0 });

      const play = () => {
        gsap.to(words, {
          yPercent: 0,
          opacity: 1,
          stagger: 0.032,
          duration: 0.72,
          ease: "power3.out",
          overwrite: "auto",
        });
      };

      const reset = () => {
        gsap.to(words, {
          yPercent: 115,
          opacity: 0,
          duration: 0.35,
          ease: "power2.in",
          overwrite: "auto",
        });
      };

      ScrollTrigger.create({
        trigger: el,
        start: start ? `top ${start}` : "top 90%",
        once,
        onEnter: play,
        onEnterBack: play,
        ...(once ? {} : { onLeaveBack: reset }),
      });
    }, textRef);

    return () => ctx.revert();
  }, [text, start, once]);

  const words = text.split(" ");

  return (
    <span ref={textRef}>
      {words.map((word, i) => (
        <span key={i}>
          <span className="inline-block overflow-hidden align-bottom px-[0.04em] -mx-[0.04em]">
            <span className="word inline-block will-change-transform">
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}
