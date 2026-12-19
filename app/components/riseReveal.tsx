"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

export default function RiseReveal({
  children,
  className,
  delay = 0,
  y = 32,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (el.getBoundingClientRect().bottom < 0) {
        gsap.set(el, { y: 0, opacity: 1 });
        return;
      }

      gsap.set(el, { y, opacity: 0 });

      const play = () => {
        gsap.to(el, {
          y: 0,
          opacity: 1,
          duration: 0.75,
          delay,
          ease: "power3.out",
          overwrite: "auto",
        });
      };

      ScrollTrigger.create({
        trigger: el,
        start: "top 92%",
        once: true,
        onEnter: play,
        onEnterBack: play,
      });
    }, ref);

    return () => ctx.revert();
  }, [delay, y]);

  return (
    <div ref={ref} className={`will-change-transform ${className ?? ""}`}>
      {children}
    </div>
  );
}
