"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Props = {
  onFinish: () => void;
};

const GREETINGS = [
  "Hello",
  "Bonjour",
  "Hola",
  "Ciao",
  "こんにちは",
  "안녕하세요",
  "Hallo",
  "Olá",
];

export default function Preloader({ onFinish }: Props) {
  const loaderRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const finalWrapRef = useRef<HTMLSpanElement>(null);
  const finalStemRef = useRef<HTMLSpanElement>(null);
  const inlineDotRef = useRef<HTMLSpanElement>(null);
  const flyingDotRef = useRef<HTMLDivElement>(null);
  const onFinishRef = useRef(onFinish);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // If user refreshed mid-page, skip preloader immediately so scroll restoration & ScrollTriggers stay intact
    if (window.scrollY > 120) {
      document.body.classList.remove("overflow-y-hidden");
      window.lenis?.start();
      const rafId = requestAnimationFrame(() => {
        onFinishRef.current();
        ScrollTrigger.refresh();
      });
      return () => cancelAnimationFrame(rafId);
    }

    const loader = loaderRef.current;
    const wordEl = wordRef.current;
    const finalWrap = finalWrapRef.current;
    const finalStem = finalStemRef.current;
    const inlineDot = inlineDotRef.current;
    const flyingDot = flyingDotRef.current;

    if (
      !loader ||
      !wordEl ||
      !finalWrap ||
      !finalStem ||
      !inlineDot ||
      !flyingDot
    ) {
      return;
    }

    window.lenis?.stop();
    document.body.classList.add("overflow-y-hidden");

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setLoading(false);
          onFinishRef.current();
          requestAnimationFrame(() => ScrollTrigger.refresh());
        },
      });

      gsap.set(finalWrap, { display: "none", opacity: 0 });
      gsap.set(flyingDot, { display: "none", opacity: 0 });

      // Phase 1: Entrance on "Hello", then rapid multilingual cycle
      wordEl.textContent = GREETINGS[0];
      tl.fromTo(
        wordEl,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" }
      );

      const durations = [0.22, 0.16, 0.14, 0.13, 0.13, 0.14, 0.16];
      for (let i = 1; i < GREETINGS.length; i++) {
        const text = GREETINGS[i];
        tl.call(
          () => {
            wordEl.textContent = text;
          },
          [],
          `+=${durations[i - 1] ?? 0.14}`
        );
      }

      // Phase 2: Land on final Indonesian greeting "Hai" (with detachable dot on "i")
      tl.set(wordEl, { display: "none" }, "+=0.16")
        .set(finalWrap, { display: "inline-flex", opacity: 1 })
        // Brief hold so "Hai" registers clearly, then detach the square dot of "i"
        .call(
          () => {
            const rect = inlineDot.getBoundingClientRect();
            const size = Math.max(rect.width, 8);
            const startX = rect.left + rect.width / 2;
            const startY = rect.top;

            gsap.set(inlineDot, { opacity: 0 });
            gsap.set(flyingDot, {
              display: "block",
              opacity: 1,
              width: size,
              height: size,
              left: startX,
              top: startY,
              xPercent: -50,
              yPercent: 0,
            });
          },
          [],
          "+=0.34"
        )
        // Letters "Haı" gently fade away as the square dot glides flush to the top-center edge
        .to(
          finalStem,
          {
            opacity: 0,
            y: 16,
            duration: 0.36,
            ease: "power2.in",
          },
          "+=0.02"
        )
        .to(
          flyingDot,
          {
            left: "50%",
            top: 0,
            width: 22,
            height: 22,
            duration: 0.58,
            ease: "power3.inOut",
          },
          "<"
        )
        // Phase 3: Crisp square expands smoothly downward from top-center edge to fill 100% of screen (true width/height = zero pixelation)
        .to(
          flyingDot,
          {
            width: "100vw",
            height: "100dvh",
            duration: 0.82,
            ease: "power4.inOut",
          },
          "+=0.06"
        )
        // Dissolve preloader seamlessly into Hero's matching stone-200 canvas before Hero elements animate in
        .to(
          loader,
          {
            opacity: 0,
            duration: 0.3,
            ease: "power2.out",
          },
          "-=0.08"
        );
    }, loaderRef);

    return () => {
      ctx.revert();
      document.body.classList.remove("overflow-y-hidden");
    };
  }, []);

  if (!loading) return null;

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 bg-stone-950 z-9999 flex items-center justify-center overflow-hidden"
    >
      <div className="text-stone-100 text-5xl sm:text-6xl md:text-7xl font-medium tracking-[-0.02em] leading-none select-none flex items-center justify-center">
        {/* Multilingual cycling word */}
        <span ref={wordRef} className="inline-block will-change-transform" />

        {/* Final word "Hai" with detachable dot on the letter "i" */}
        <span
          ref={finalWrapRef}
          className="inline-flex items-baseline leading-none"
          style={{ display: "none" }}
        >
          <span
            ref={finalStemRef}
            className="inline-flex items-baseline will-change-transform"
          >
            <span>Ha</span>
            <span className="relative inline-block leading-none">
              <span aria-hidden="true" className="opacity-0">
                i
              </span>
              <span className="absolute inset-x-0 bottom-[0.145em] flex flex-col items-center">
                <span
                  ref={inlineDotRef}
                  className="block w-[0.105em] h-[0.105em] bg-stone-100 mb-[0.095em] shrink-0"
                />
                <span className="block w-[0.105em] h-[0.525em] bg-stone-100 shrink-0" />
              </span>
            </span>
          </span>
        </span>
      </div>

      {/* Detached custom square element that docks at top-center and expands cleanly downward */}
      <div
        ref={flyingDotRef}
        className="fixed bg-stone-100 pointer-events-none will-change-[width,height,top,left]"
        style={{ display: "none" }}
      />
    </div>
  );
}
