"use client";

import { ArrowRightStroke, GridCircle } from "@boxicons/react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import TextAnimate from "./textAnimate";
import ButtonAnimate from "./buttonAnimate";
import ParallaxHover from "./paralaxHover";
import CvModal from "./cvModal";
import { playFair } from "../lib/font";

type Props = {
  ready: boolean;
};

const PREVIEW_IMAGES = [
  "https://cdn.dribbble.com/userupload/47083615/file/a85abfca077020d923641e49665a44c6.png?resize=2048x1536&vertical=center",
  "https://cdn.dribbble.com/userupload/47653992/file/1ddf0794874da9b2e76bf0958c901c35.png?format=webp&resize=640x480&vertical=center",
  "https://cdn.dribbble.com/userupload/47317381/file/36bff4c595239e01fb9a707e1091bb14.png?format=webp&resize=800x600&vertical=center",
  "https://cdn.dribbble.com/userupload/47264529/file/156b33b66b177c39dc6709d118d37ae6.png?format=webp&resize=800x600&vertical=center",
  "https://cdn.dribbble.com/userupload/47218260/file/ff5cfc6dab636e46d9df351aadabab86.png?resize=2048x1536&vertical=center",
];

const FILM_GRAIN_SVG =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export default function Hero({ ready }: Props) {
  const [portraitMode, setPortraitMode] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const heroStageRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const glowDriftRef = useRef<HTMLDivElement>(null);
  const portraitStageRef = useRef<HTMLDivElement>(null);
  const portraitDriftRef = useRef<HTMLDivElement>(null);
  const posterOverlayRef = useRef<HTMLDivElement>(null);
  const rippleRing1Ref = useRef<HTMLDivElement>(null);
  const rippleRing2Ref = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const hasInteractedRef = useRef(false);

  const scrollTo = useCallback((target: string) => {
    if (window.lenis) {
      window.lenis.scrollTo(target);
      return;
    }
    const el = document.querySelector(target);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  // ESC key exits expanded portrait mode
  useEffect(() => {
    if (!portraitMode) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPortraitMode(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [portraitMode]);

  // Wheel-snap inside the inline work preview pill
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let currentIndex = 0;
    let isLocked = false;
    let accumulatedDelta = 0;
    let unlockTimer: ReturnType<typeof setTimeout> | null = null;
    const total = el.children.length;

    const handleEnter = () => window.lenis?.stop();
    const handleLeave = () => window.lenis?.start();

    const goToSlide = (index: number, smooth = true) => {
      const slideHeight = el.clientHeight;
      el.scrollTo({
        top: index * slideHeight,
        behavior: smooth ? "smooth" : "auto",
      });
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (isLocked) return;

      accumulatedDelta += e.deltaY;
      if (Math.abs(accumulatedDelta) < 70) return;

      isLocked = true;
      currentIndex =
        accumulatedDelta > 0
          ? Math.min(currentIndex + 1, total - 1)
          : Math.max(currentIndex - 1, 0);

      goToSlide(currentIndex);
      accumulatedDelta = 0;

      unlockTimer = setTimeout(() => {
        isLocked = false;
      }, 280);
    };

    el.addEventListener("mouseenter", handleEnter);
    el.addEventListener("mouseleave", handleLeave);
    el.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      if (unlockTimer) clearTimeout(unlockTimer);
      window.lenis?.start();
      el.removeEventListener("mouseenter", handleEnter);
      el.removeEventListener("mouseleave", handleLeave);
      el.removeEventListener("wheel", handleWheel);
    };
  }, []);

  // Mouse-responsive studio drift on portrait cutout + atmospheric glow
  useEffect(() => {
    const stage = heroStageRef.current;
    const glowDrift = glowDriftRef.current;
    const portraitDrift = portraitDriftRef.current;
    if (!stage || !glowDrift || !portraitDrift) return;

    const ctx = gsap.context(() => {
      const pX = gsap.quickTo(portraitDrift, "x", {
        duration: 0.85,
        ease: "power3.out",
      });
      const pY = gsap.quickTo(portraitDrift, "y", {
        duration: 0.85,
        ease: "power3.out",
      });
      const pRot = gsap.quickTo(portraitDrift, "rotation", {
        duration: 0.95,
        ease: "power3.out",
      });
      const gX = gsap.quickTo(glowDrift, "x", {
        duration: 1.2,
        ease: "power2.out",
      });
      const gY = gsap.quickTo(glowDrift, "y", {
        duration: 1.2,
        ease: "power2.out",
      });

      const handleMove = (e: MouseEvent) => {
        const rect = stage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        pX(nx * -22);
        pY(ny * -12);
        pRot(nx * 1.6);
        gX(nx * 40);
        gY(ny * 18);
      };

      const handleLeave = () => {
        pX(0);
        pY(0);
        pRot(0);
        gX(0);
        gY(0);
      };

      stage.addEventListener("mousemove", handleMove, { passive: true });
      stage.addEventListener("mouseleave", handleLeave);

      return () => {
        stage.removeEventListener("mousemove", handleMove);
        stage.removeEventListener("mouseleave", handleLeave);
      };
    }, heroStageRef);

    return () => ctx.revert();
  }, []);

  // Initial hidden states before preloader completes
  useEffect(() => {
    if (!headerRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<HTMLElement>(".hero-line");
      const pills = gsap.utils.toArray<HTMLElement>(".hero-pill");
      const reveals = gsap.utils.toArray<HTMLElement>(".hero-reveal");

      gsap.set(lines, { y: 36, opacity: 0 });
      gsap.set(pills, { scale: 0.72, opacity: 0 });
      gsap.set(reveals, { y: 18, opacity: 0 });

      if (portraitStageRef.current) {
        gsap.set(portraitStageRef.current, {
          scale: 0.25,
          y: 60,
          opacity: 0,
        });
      }
      if (posterOverlayRef.current) {
        gsap.set(posterOverlayRef.current, { opacity: 0, y: 20 });
      }
    }, headerRef);

    return () => ctx.revert();
  }, []);

  // Entrance & scroll choreography
  useEffect(() => {
    if (!ready || !headerRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<HTMLElement>(".hero-line");
      const pills = gsap.utils.toArray<HTMLElement>(".hero-pill");
      const reveals = gsap.utils.toArray<HTMLElement>(".hero-reveal");
      const animUp = gsap.utils.toArray<HTMLElement>(".animup");
      const animBlob = gsap.utils.toArray<HTMLElement>(".animblob");

      const tl = gsap.timeline({
        onComplete: () => {
          window.lenis?.start();
          document.body.classList.remove("overflow-y-hidden");
          ScrollTrigger.refresh();
        },
      });

      tl.to(
        lines,
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.11,
          ease: "power3.out",
        },
        0.05
      )
        .to(
          pills,
          {
            scale: 1,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: "back.out(1.6)",
          },
          0.22
        )
        .to(
          reveals,
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
          },
          0.38
        );

      if (storyRef.current) {
        gsap.fromTo(
          storyRef.current,
          {
            clipPath: "ellipse(500% 100% at 50% 100%)",
          },
          {
            clipPath: "ellipse(200% 100% at 50% 100%)",
            ease: "none",
            scrollTrigger: {
              trigger: storyRef.current,
              start: "top bottom",
              end: "center center",
              scrub: 1,
            },
          }
        );
      }

      animUp.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      animBlob.forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 0.82, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.65,
            ease: "back.out(1.4)",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, headerRef);

    return () => ctx.revert();
  }, [ready]);

  // Water-droplet radial scatter + center portrait expansion animation
  useEffect(() => {
    if (!hasInteractedRef.current) return;
    const stage = heroStageRef.current;
    if (!stage) return;

    const rippleItems = Array.from(
      stage.querySelectorAll<HTMLElement>(".ripple-item")
    );
    const centerPill = stage.querySelector<HTMLElement>(".center-trigger-pill");
    const portraitStage = portraitStageRef.current;
    const posterOverlay = posterOverlayRef.current;
    const glow = glowRef.current;
    const ring1 = rippleRing1Ref.current;
    const ring2 = rippleRing2Ref.current;

    const stageRect = stage.getBoundingClientRect();
    const cx = stageRect.left + stageRect.width / 2;
    const cy = stageRect.top + stageRect.height / 2;

    if (portraitMode) {
      // Expanding water-droplet ripple rings from center
      if (ring1 && ring2) {
        gsap.fromTo(
          ring1,
          { scale: 0.12, opacity: 0.7 },
          {
            scale: 3.4,
            opacity: 0,
            duration: 0.95,
            ease: "power2.out",
            overwrite: "auto",
          }
        );
        gsap.fromTo(
          ring2,
          { scale: 0.08, opacity: 0.55 },
          {
            scale: 2.6,
            opacity: 0,
            duration: 1.1,
            delay: 0.08,
            ease: "power2.out",
            overwrite: "auto",
          }
        );
      }

      // Push every typography/UI item radially outward with organic random offsets
      rippleItems.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const ex = rect.left + rect.width / 2;
        const ey = rect.top + rect.height / 2;

        let dx = ex - cx;
        let dy = ey - cy;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 10) {
          const randAngle = Math.random() * Math.PI * 2;
          dx = Math.cos(randAngle);
          dy = Math.sin(randAngle);
        }

        const baseAngle = Math.atan2(dy, dx);
        const jitterAngle = baseAngle + gsap.utils.random(-0.35, 0.35);
        const pushDist = gsap.utils.random(170, 340);
        const targetX = Math.cos(jitterAngle) * pushDist;
        const targetY = Math.sin(jitterAngle) * pushDist;
        const delay = Math.min(dist / 1400, 0.22);

        gsap.to(el, {
          x: targetX,
          y: targetY,
          rotation: gsap.utils.random(-16, 16),
          scale: gsap.utils.random(0.84, 0.96),
          opacity: 0,
          filter: "blur(3px)",
          duration: 0.85,
          delay,
          ease: "power3.out",
          overwrite: "auto",
        });
      });

      if (centerPill) {
        gsap.to(centerPill, {
          scale: 2.2,
          opacity: 0,
          duration: 0.45,
          ease: "power2.in",
          overwrite: "auto",
        });
      }

      // Expand the full centered cutout portrait
      if (portraitStage) {
        gsap.fromTo(
          portraitStage,
          { scale: 0.22, y: 70, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.95,
            delay: 0.14,
            ease: "power4.out",
            overwrite: "auto",
          }
        );
      }

      // Intensify warm coral-orange bottom glow for poster mode
      if (glow) {
        gsap.to(glow, {
          scale: 1.22,
          y: -16,
          opacity: 1,
          duration: 1.0,
          ease: "power2.out",
          overwrite: "auto",
        });
      }

      // Reveal minimal poster side identity & back pill
      if (posterOverlay) {
        gsap.fromTo(
          posterOverlay,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: 0.35,
            ease: "power3.out",
            overwrite: "auto",
          }
        );
      }
    } else {
      // Collapse poster overlay & portrait back to center
      if (posterOverlay) {
        gsap.to(posterOverlay, {
          opacity: 0,
          y: 12,
          duration: 0.3,
          ease: "power2.in",
          overwrite: "auto",
        });
      }

      if (portraitStage) {
        gsap.to(portraitStage, {
          scale: 0.22,
          y: 60,
          opacity: 0,
          duration: 0.55,
          ease: "power3.in",
          overwrite: "auto",
        });
      }

      if (glow) {
        gsap.to(glow, {
          scale: 1,
          y: 0,
          opacity: 0.85,
          duration: 0.8,
          ease: "power2.out",
          overwrite: "auto",
        });
      }

      if (centerPill) {
        gsap.to(centerPill, {
          scale: 1,
          opacity: 1,
          duration: 0.65,
          delay: 0.18,
          ease: "back.out(1.5)",
          overwrite: "auto",
        });
      }

      // Pull all scattered words back smoothly to their clean editorial grid
      gsap.to(rippleItems, {
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        opacity: 1,
        filter: "blur(0px)",
        duration: 0.8,
        delay: 0.12,
        stagger: { amount: 0.14, from: "edges" },
        ease: "power4.out",
        overwrite: "auto",
      });
    }
  }, [portraitMode]);

  const handleTogglePortrait = () => {
    hasInteractedRef.current = true;
    setPortraitMode((prev) => !prev);
  };

  return (
    <header ref={headerRef} className="bg-[#F2F1ED] overflow-x-clip">
      {/* Full-Viewport Cozy Sunlit Editorial Hero */}
      <div
        ref={heroStageRef}
        data-nav-theme="light"
        className="relative z-10 h-svh min-h-[680px] w-full overflow-hidden bg-[#F2F1ED] flex flex-col justify-center"
      >
        {/* Diagonal Morning-Light Studio Shadow Rays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "linear-gradient(128deg, rgba(255,255,255,0.78) 0%, rgba(242,241,237,0) 24%, rgba(28,25,23,0.045) 36%, rgba(255,255,255,0.5) 52%, rgba(28,25,23,0.04) 68%, rgba(255,255,255,0.45) 86%, rgba(242,241,237,0) 100%)",
          }}
        />

        {/* Subtle Matte Paper Film Grain */}
        <div
          aria-hidden="true"
          style={{ backgroundImage: FILM_GRAIN_SVG }}
          className="pointer-events-none absolute inset-0 z-10 opacity-[0.032] mix-blend-multiply"
        />

        {/* Expanding Water-Droplet Ripple Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
        >
          <div
            ref={rippleRing1Ref}
            className="w-40 h-40 rounded-full border border-stone-900/20 opacity-0 will-change-transform"
          />
          <div
            ref={rippleRing2Ref}
            className="absolute w-40 h-40 rounded-full border border-orange-500/35 opacity-0 will-change-transform"
          />
        </div>

        {/* Expanded Centered Cutout Portrait Layer (Revealed on Click) */}
        <div
          ref={portraitStageRef}
          className={`absolute inset-x-0 bottom-0 z-20 flex justify-center items-end h-full will-change-transform ${
            portraitMode ? "pointer-events-none" : "pointer-events-none"
          }`}
        >
          <div
            ref={portraitDriftRef}
            className="relative h-[74vh] sm:h-[82vh] md:h-[91vh] w-[96vw] max-w-[1200px] will-change-transform"
          >
            <Image
              src="/images/sf.png"
              alt="Agung Nurdiansyah full studio portrait"
              fill
              priority
              sizes="(max-width: 768px) 96vw, 1200px"
              className="object-contain object-bottom contrast-[1.04] saturate-[0.9] drop-shadow-[0_28px_56px_rgba(28,25,23,0.14)] select-none"
            />
          </div>
        </div>

        {/* Delicate Warm Coral-Orange Atmospheric Bottom Glow */}
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-24 z-25 h-[40vh] opacity-85 will-change-transform"
        >
          <div
            ref={glowDriftRef}
            className="relative h-full w-full will-change-transform"
          >
            <div
              className="absolute left-[4%] bottom-0 h-[34vh] w-[66vw] rounded-full blur-[88px] opacity-75"
              style={{
                background:
                  "radial-gradient(ellipse at 45% 75%, rgba(255,68,20,0.85) 0%, rgba(249,115,22,0.52) 45%, rgba(242,241,237,0) 100%)",
              }}
            />
            <div
              className="absolute right-[4%] -bottom-6 h-[28vh] w-[52vw] rounded-full blur-[95px] opacity-55"
              style={{
                background:
                  "radial-gradient(ellipse at 55% 78%, rgba(245,158,11,0.62) 0%, rgba(251,146,60,0.34) 50%, rgba(242,241,237,0) 100%)",
              }}
            />
          </div>
        </div>

        {/* Poster Mode Editorial Overlay (Left Identity + Back Button) */}
        <div
          ref={posterOverlayRef}
          className={`absolute inset-0 z-30 w-full max-w-[1440px] mx-auto px-6 sm:px-10 md:px-14 pt-24 pb-20 grid grid-cols-1 md:grid-cols-12 items-start md:items-center ${
            portraitMode ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <div className="md:col-span-4 flex flex-col items-start gap-4">
            <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-stone-500">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
              <span>Cimahi, Indonesia</span>
            </div>
            <p className="text-3xl sm:text-4xl lg:text-[2.7rem] font-medium tracking-[-0.03em] leading-[1.03] text-stone-900 uppercase">
              Agung
              <br />
              Nurdiansyah
            </p>
            <div className="h-px w-8 bg-stone-400/70" />
            <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.15em] text-stone-500 leading-relaxed max-w-[220px]">
              Fullstack Web Developer
              <br />
              &amp; Digital Designer
            </p>
            <div className="flex items-center gap-5 pt-1 text-[11px] font-mono uppercase tracking-[0.13em] text-stone-800">
              <button
                type="button"
                onClick={() => scrollTo("#work")}
                className="group hover-target hover-blob inline-flex items-center gap-1 md:cursor-none hover:text-orange-600 transition-colors"
              >
                <span>Work</span>
                <span>↗</span>
              </button>
              <a
                href="https://github.com/nurdiansyahagung10"
                target="_blank"
                rel="noopener noreferrer"
                className="group hover-target hover-blob inline-flex items-center gap-1 md:cursor-none hover:text-orange-600 transition-colors"
              >
                <span>GitHub</span>
                <span>↗</span>
              </a>
            </div>
          </div>

          <div className="hidden md:block md:col-span-5" />

          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between md:h-[36vh] mt-4 md:mt-0">
            <div className="hidden md:block text-right text-[11px] font-mono uppercase tracking-[0.16em] text-stone-500">
              <div>Portrait Mode</div>
              <div className="text-stone-900">Move cursor</div>
            </div>

            <ParallaxHover strength={0.6}>
              <button
                type="button"
                onClick={handleTogglePortrait}
                className="hover-target hover-blob md:cursor-none inline-flex items-center gap-2 rounded-full bg-stone-950/90 text-stone-100 px-5 py-2.5 text-xs font-mono uppercase tracking-[0.14em] shadow-[0_12px_28px_rgba(0,0,0,0.2)] hover:bg-stone-900 transition-colors"
              >
                <span>✕</span>
                <span>Back</span>
              </button>
            </ParallaxHover>
          </div>
        </div>

        {/* Center 3-Line Editorial Statement + Swapped Inline Capsules */}
        <div
          className={`relative z-30 container mx-auto max-w-5xl px-6 flex flex-col items-center text-center ${
            portraitMode ? "pointer-events-none" : "pointer-events-auto"
          }`}
        >
          <h1
            className={`${playFair.className} font-normal text-stone-900 text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] leading-[1.22] md:leading-[1.18] tracking-[-0.025em] select-none`}
          >
            {/* Line 1: Now features the Project Preview Scroll Pill */}
            <span className="hero-line block will-change-transform">
              <span className="ripple-item inline-block will-change-transform">
                I&apos;m
              </span>{" "}
              <span className="ripple-item inline-block italic text-stone-500 font-normal will-change-transform">
                Agung
              </span>{" "}
              <span className="ripple-item hero-pill inline-block align-middle mx-1 md:mx-2 will-change-transform">
                <motion.div
                  whileHover={{ scale: 1.08, rotate: -2 }}
                  transition={{ type: "spring", stiffness: 380, damping: 20 }}
                  role="region"
                  aria-label="Featured work previews"
                  className="relative inline-flex align-middle -translate-y-1 w-[1.75em] h-[0.95em] rounded-full bg-stone-950 p-[3px] shadow-[0_12px_28px_rgba(28,25,23,0.22)] ring-1 ring-black/15 md:cursor-none"
                >
                  <div
                    data-lenis-prevent
                    ref={scrollRef}
                    className="w-full h-full overflow-hidden rounded-full no-scrollbar"
                    style={{ scrollSnapType: "y mandatory" }}
                  >
                    {PREVIEW_IMAGES.map((image, index) => (
                      <div
                        key={index}
                        data-cursor-text="Scroll projects"
                        style={{ scrollSnapAlign: "start" }}
                        className="relative w-full h-full overflow-hidden shrink-0 hover-target"
                      >
                        <Image
                          src={image}
                          alt={`Selected project preview ${index + 1}`}
                          fill
                          unoptimized
                          sizes="130px"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </motion.div>
              </span>
              <span className="ripple-item inline-block will-change-transform">
                ,
              </span>
            </span>

            {/* Line 2: Center Clickable "That's me" Portrait Pill */}
            <span className="hero-line block will-change-transform">
              <span className="ripple-item inline-block will-change-transform">
                a
              </span>{" "}
              <span className="ripple-item inline-block will-change-transform">
                Fullstack
              </span>{" "}
              <span className="center-trigger-pill hero-pill inline-block align-middle mx-1 md:mx-2 will-change-transform">
                <motion.button
                  type="button"
                  onClick={handleTogglePortrait}
                  whileHover={{ scale: 1.12, rotate: 2 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 380, damping: 18 }}
                  aria-label="Expand portrait view"
                  data-cursor-text="Click me"
                  className="hover-target hover-blob relative inline-flex align-middle -translate-y-1 w-[1.75em] h-[0.95em] rounded-full bg-stone-950 p-[3px] shadow-[0_14px_32px_rgba(28,25,23,0.28)] ring-2 ring-orange-500/40 hover:ring-orange-500/90 overflow-hidden md:cursor-none transition-shadow duration-300"
                >
                  <span className="relative w-full h-full rounded-full overflow-hidden bg-stone-200">
                    <Image
                      src="/images/fd.png"
                      alt="Agung Nurdiansyah — click to expand"
                      fill
                      priority
                      sizes="130px"
                      className="object-cover object-top scale-125 grayscale contrast-110 hover:grayscale-0 transition-[filter] duration-500"
                    />
                  </span>
                </motion.button>
              </span>{" "}
              <span className="ripple-item inline-block italic text-stone-500 font-normal will-change-transform">
                Developer
              </span>
            </span>

            {/* Line 3 */}
            <span className="hero-line block will-change-transform">
              <span className="ripple-item inline-block will-change-transform">
                based
              </span>{" "}
              <span className="ripple-item inline-block will-change-transform">
                in
              </span>{" "}
              <span className="ripple-item inline-block will-change-transform">
                Indonesia
              </span>{" "}
              <span className="ripple-item hero-pill inline-block align-middle mx-1 md:mx-2 will-change-transform">
                <motion.span
                  whileHover={{ scale: 1.08, rotate: -2 }}
                  transition={{ type: "spring", stiffness: 380, damping: 20 }}
                  data-cursor-text="Cimahi, ID"
                  className="hover-target relative inline-flex align-middle -translate-y-1 w-[1.75em] h-[0.95em] rounded-full bg-stone-950 p-[3px] shadow-[0_12px_28px_rgba(28,25,23,0.22)] ring-1 ring-black/15 overflow-hidden"
                >
                  <span className="relative w-full h-full rounded-full overflow-hidden">
                    <Image
                      src="https://samplingamerica.com/wp-content/uploads/2023/08/Indonesia-1.png"
                      alt="Indonesia"
                      fill
                      unoptimized
                      sizes="130px"
                      className="object-cover"
                    />
                  </span>
                </motion.span>
              </span>
            </span>
          </h1>

          {/* Calm 2-Line Editorial Subtitle */}
          <p className="ripple-item hero-reveal mt-7 md:mt-8 max-w-md text-xs sm:text-sm md:text-[15px] text-stone-500 leading-relaxed font-normal will-change-transform">
            I have 3+ years of experience crafting fast, minimal, and scalable
            web products with thoughtful engineering and clean design.
          </p>

          {/* See My CV CTA */}
          <div className="ripple-item hero-reveal mt-5 flex items-center justify-center will-change-transform">
            <button
              type="button"
              onClick={() => setCvOpen(true)}
              className="mt-5 border hover-target hover-blob md:cursor-none border-stone-300 rounded-4xl pe-2 ps-3 py-2 flex justify-between gap-2 items-center"
            >
              <span>See my CV</span>
              <ParallaxHover className="rounded-full p-1 bg-black text-white">
                <GridCircle />
              </ParallaxHover>
            </button>
          </div>
        </div>
      </div>

      {/* Lower Dark Story Band (original layout, z-30 sits in front of the warm bottom glow) */}
      <div
        id="story"
        ref={storyRef}
        data-nav-theme="dark"
        className="relative z-30 w-full md:pt-60 pt-35 -mt-10 md:-mt-14 flex items-center justify-center flex-col pb-20 md:pb-24 bg-stone-950"
      >
        <div className="text-white md:px-20 px-4 text-center bg-stone-950 gap-15 flex flex-col">
          <div className="flex flex-col gap-24">
            <div
              className={`xl:text-4xl md:text-3xl text-2xl md:px-0 sm:px-15 xl:px-40 ${playFair.className}`}
            >
              <TextAnimate text="I'm Agung — a Full Stack Developer transforming ideas into fast, scalable, and immersive digital systems that merge creativity with engineering precision." />
            </div>
            <div className="md:text-lg md:px-20">
              <p className="animup px-6">
                I turn complex ideas into scalable SaaS platforms, intelligent
                AI products, and immersive 3D
              </p>
              <p className="animup">
                web experiences using technologies like Next.js, Node.js, and
                Three.js.
              </p>
            </div>
          </div>

          <div className="flex justify-center">
            <ParallaxHover>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#about");
                }}
                className="inline-flex animblob items-center justify-center group gap-1 md:cursor-none"
              >
                <ButtonAnimate
                  value="About Me"
                  className="py-3! px-6! hover-target hover-blob text-black! bg-amber-500!"
                />
                <span className="inline-flex items-center justify-center rounded-full -rotate-45 group-hover:text-black! transition duration-500 group-hover:-rotate-180 group-hover:bg-white! bg-amber-500 p-3 text-black">
                  <ArrowRightStroke />
                </span>
              </a>
            </ParallaxHover>
          </div>
        </div>

        <div className="gap-6 mt-24 text-white pb-6 mb-5 w-full border-stone-600 border-b">
          <div className="md:px-20 flex items-center justify-around">
            <div className="flex items-center justify-center">
              <div className="flex items-center gap-2">
                <ArrowRightStroke className="rotate-90" />
                <span>Scroll to explore</span>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <span>My short story</span>
            </div>
          </div>
        </div>
      </div>
      <CvModal isOpen={cvOpen} onClose={() => setCvOpen(false)} />
    </header>
  );
}
