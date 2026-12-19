"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import BackdropBlur from "./backdropBlur";
import ButtonAnimate from "./buttonAnimate";
import ParallaxHover from "./paralaxHover";
import { smoothScrollTo } from "../lib/smoothScroll";

const NAV_ITEMS = [
  { id: "about", label: "About", href: "#about" },
  { id: "work", label: "Work", href: "#work" },
  { id: "exp", label: "Experience", href: "#exp" },
] as const;

type SectionId = (typeof NAV_ITEMS)[number]["id"];

type Props = {
  onOpenContact?: () => void;
  explored?: boolean;
  onExplore?: (target?: string) => void;
};

let colorProbeCtx: CanvasRenderingContext2D | null = null;

/** Resolve any browser-computed CSS color (oklch, lab, srgb, rgb, etc.) via a 1x1 canvas into perceived luminance (0..1), or null if transparent */
function getOpaqueLuminance(bg: string): number | null {
  if (!bg || bg === "transparent" || bg === "rgba(0, 0, 0, 0)") return null;

  if (typeof document !== "undefined") {
    if (!colorProbeCtx) {
      const canvas = document.createElement("canvas");
      canvas.width = 1;
      canvas.height = 1;
      colorProbeCtx = canvas.getContext("2d", { willReadFrequently: true });
    }
    if (colorProbeCtx) {
      colorProbeCtx.clearRect(0, 0, 1, 1);
      colorProbeCtx.fillStyle = "rgba(0, 0, 0, 0)";
      colorProbeCtx.fillStyle = bg;
      colorProbeCtx.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = colorProbeCtx.getImageData(0, 0, 1, 1).data;
      if (a < 64) return null; // alpha < ~0.25
      return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    }
  }

  return null;
}

export default function Navbar({
  onOpenContact,
  explored = true,
  onExplore,
}: Props) {
  const navRef = useRef<HTMLElement>(null);
  const desktopPillRef = useRef<HTMLDivElement>(null);
  const mobileWrapRef = useRef<HTMLDivElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const mobileContentRef = useRef<HTMLDivElement>(null);
  const bar1Ref = useRef<HTMLSpanElement>(null);
  const bar2Ref = useRef<HTMLSpanElement>(null);
  const bar3Ref = useRef<HTMLSpanElement>(null);
  const hasToggledMobileRef = useRef(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isDarkBg, setIsDarkBg] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);

  const scrollTo = useCallback(
    (target: string) => {
      setIsOpen(false);
      if (!explored && onExplore) {
        onExplore(target);
        return;
      }
      smoothScrollTo(target);
    },
    [explored, onExplore]
  );

  // GSAP entrance + subtle scroll-depth & magnetic hover polish on navbar
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const ctx = gsap.context(() => {
      const targets = [desktopPillRef.current, mobileWrapRef.current].filter(
        Boolean
      );

      gsap.fromTo(
        targets,
        { y: -24, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          delay: 0.15,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      // Subtle magnetic pull on desktop nav buttons
      const navButtons = Array.from(
        nav.querySelectorAll<HTMLElement>(".nav-magnetic-item")
      );
      const cleanups: (() => void)[] = [];

      navButtons.forEach((btn) => {
        const xTo = gsap.quickTo(btn, "x", {
          duration: 0.45,
          ease: "power3.out",
        });
        const yTo = gsap.quickTo(btn, "y", {
          duration: 0.45,
          ease: "power3.out",
        });

        const onMove = (e: MouseEvent) => {
          const r = btn.getBoundingClientRect();
          const nx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
          const ny = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
          xTo(nx * 5);
          yTo(ny * 3);
        };
        const onLeave = () => {
          xTo(0);
          yTo(0);
        };

        btn.addEventListener("mousemove", onMove, { passive: true });
        btn.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          btn.removeEventListener("mousemove", onMove);
          btn.removeEventListener("mouseleave", onLeave);
        });
      });

      // Subtle pill compaction when scrolled down
      const pill = desktopPillRef.current;
      let isCompact = false;
      const onScroll = () => {
        if (!pill) return;
        const shouldCompact = window.scrollY > 80;
        if (shouldCompact !== isCompact) {
          isCompact = shouldCompact;
          gsap.to(pill, {
            scale: shouldCompact ? 0.96 : 1,
            y: shouldCompact ? -2 : 0,
            duration: 0.45,
            ease: "power3.out",
            overwrite: "auto",
          });
        }
      };

      window.addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", onScroll));

      return () => {
        cleanups.forEach((fn) => fn());
      };
    }, navRef);

    return () => ctx.revert();
  }, []);

  // GSAP-choreographed mobile drawer open/close + staggered link & hamburger morph
  useEffect(() => {
    const drawer = mobileDrawerRef.current;
    const content = mobileContentRef.current;
    const bar1 = bar1Ref.current;
    const bar2 = bar2Ref.current;
    const bar3 = bar3Ref.current;
    if (!drawer || !content || !bar1 || !bar2 || !bar3) return;

    const items = Array.from(
      content.querySelectorAll<HTMLElement>(".mobile-nav-item")
    );
    const footer = content.querySelector<HTMLElement>(".mobile-nav-footer");

    // Initial closed state without playing close animation on first mount
    if (!hasToggledMobileRef.current) {
      if (!isOpen) {
        gsap.set(drawer, { width: 52, height: 52, borderRadius: 22 });
        gsap.set(content, { autoAlpha: 0, pointerEvents: "none" });
        gsap.set(items, { y: 26, opacity: 0, filter: "blur(5px)" });
        if (footer) gsap.set(footer, { y: 16, opacity: 0 });
        return;
      }
      hasToggledMobileRef.current = true;
    }

    gsap.killTweensOf([drawer, content, bar1, bar2, bar3, ...items, footer]);

    const tl = gsap.timeline();

    if (isOpen) {
      tl.set(content, { autoAlpha: 1, pointerEvents: "auto" })
        .to(
          drawer,
          {
            width: "86vw",
            height: "78dvh",
            borderRadius: 28,
            duration: 0.62,
            ease: "expo.out",
          },
          0
        )
        .to(bar1, { y: 7, rotation: 45, duration: 0.36, ease: "power3.inOut" }, 0)
        .to(bar2, { scaleX: 0, opacity: 0, duration: 0.22, ease: "power2.in" }, 0)
        .to(bar3, { y: -7, rotation: -45, duration: 0.36, ease: "power3.inOut" }, 0)
        .fromTo(
          items,
          { y: 26, opacity: 0, filter: "blur(5px)" },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.52,
            stagger: 0.06,
            ease: "power3.out",
          },
          0.16
        );

      if (footer) {
        tl.fromTo(
          footer,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.44, ease: "power3.out" },
          0.34
        );
      }
    } else {
      if (footer) {
        tl.to(footer, { opacity: 0, y: 10, duration: 0.16, ease: "power2.in" }, 0);
      }
      tl.to(
        items,
        {
          opacity: 0,
          y: -12,
          filter: "blur(3px)",
          duration: 0.18,
          stagger: { each: 0.025, from: "end" },
          ease: "power2.in",
        },
        0
      )
        .to(
          drawer,
          {
            width: 52,
            height: 52,
            borderRadius: 22,
            duration: 0.48,
            ease: "power4.inOut",
          },
          0.12
        )
        .to(bar1, { y: 0, rotation: 0, duration: 0.34, ease: "power3.inOut" }, 0.12)
        .to(bar2, { scaleX: 1, opacity: 1, duration: 0.28, ease: "power2.out" }, 0.22)
        .to(bar3, { y: 0, rotation: 0, duration: 0.34, ease: "power3.inOut" }, 0.12)
        .set(content, { autoAlpha: 0, pointerEvents: "none" });
    }

    return () => {
      tl.kill();
    };
  }, [isOpen]);

  // Lock background scroll & close on ESC while mobile drawer is open
  useEffect(() => {
    if (!isOpen) return;
    window.lenis?.stop();
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      if (explored) window.lenis?.start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, explored]);

  useEffect(() => {
    let rafId: number | null = null;

    const updateNavState = () => {
      rafId = null;

      // On the initial Hero landing page, always stay on the light-bg dark-ink pill
      if (!explored) {
        setIsDarkBg(false);
        setActiveSection(null);
        return;
      }

      // Automatically sample the real background color directly behind the navbar pill
      const probeX = window.innerWidth / 2;
      const probeY = 44;
      const stack = document.elementsFromPoint(probeX, probeY);
      const navEl = navRef.current;

      for (const el of stack) {
        if (navEl && (el === navEl || navEl.contains(el))) continue;
        if (!(el instanceof HTMLElement)) continue;
        if (el.getAttribute("aria-hidden") === "true") continue;
        if (el.dataset.navIgnore === "true") continue;

        const style = window.getComputedStyle(el);
        if (style.visibility === "hidden" || parseFloat(style.opacity) < 0.1) {
          continue;
        }
        const lum = getOpaqueLuminance(style.backgroundColor);
        if (lum !== null) {
          setIsDarkBg(lum < 0.45);
          break;
        }
      }

      const sectionProbeY = window.innerHeight * 0.35;
      let currentActive: SectionId | null = null;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= sectionProbeY) {
          currentActive = item.id;
        }
      }
      setActiveSection(currentActive);
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateNavState);
      }
    };

    // Run immediately and after transition settles
    scheduleUpdate();
    const settleTimer1 = setTimeout(scheduleUpdate, 160);
    const settleTimer2 = setTimeout(scheduleUpdate, 550);

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      clearTimeout(settleTimer1);
      clearTimeout(settleTimer2);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [explored]);

  return (
    <nav
      ref={navRef}
      className="p-4 w-full z-40 fixed top-0 right-0 pointer-events-none"
    >
      <div className="flex justify-between w-full items-center">
        {/* Desktop Lightweight Frosted Glass Pill Navbar */}
        <div className="hidden md:flex mt-3 justify-center w-full items-center">
          <div
            ref={desktopPillRef}
            className={`
              pointer-events-auto flex items-center justify-between gap-4 p-1.5 ps-6 rounded-4xl
              transition-colors duration-300 backdrop-blur-lg will-change-transform
              ${isDarkBg ? "bg-white/10 text-white" : "bg-black/5 text-black"}
            `}
          >
            <div className="flex items-center gap-6">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.href)}
                    className="nav-magnetic-item relative hover-target hover-blob px-3 py-1 rounded-full transition-colors md:cursor-none will-change-transform"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className={`absolute inset-0 rounded-full -z-10 ${
                          isDarkBg ? "bg-white/15" : "bg-black/10"
                        }`}
                      />
                    )}
                    {item.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() =>
                  onOpenContact ? onOpenContact() : scrollTo("#footer")
                }
                className="md:cursor-none"
              >
                <ParallaxHover className="hover-target hover-blob">
                  <ButtonAnimate className="bg-black!" value="Contact" />
                </ParallaxHover>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Floating Drawer (GSAP Choreographed) */}
        <div
          ref={mobileWrapRef}
          className="w-full mt-2 md:hidden flex justify-end relative z-20 will-change-transform"
        >
          <div
            ref={mobileDrawerRef}
            style={{ width: 52, height: 52, borderRadius: 22 }}
            className="pointer-events-auto absolute top-0 right-0 bg-stone-950/95 backdrop-blur-md text-white border border-white/15 shadow-[0_12px_32px_rgba(0,0,0,0.28)] flex flex-col overflow-hidden z-20 will-change-[width,height,border-radius]"
          >
            <div className="flex justify-end shrink-0">
              <button
                type="button"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                onClick={() => {
                  hasToggledMobileRef.current = true;
                  setIsOpen((prev) => !prev);
                }}
                className="w-[52px] h-[52px] flex justify-center items-center shrink-0"
              >
                <div className="flex flex-col gap-1.25">
                  <span
                    ref={bar1Ref}
                    className="w-6 h-0.5 rounded-2xl bg-white will-change-transform"
                  />
                  <span
                    ref={bar2Ref}
                    className="w-6 h-0.5 rounded-2xl bg-white will-change-transform"
                  />
                  <span
                    ref={bar3Ref}
                    className="w-6 h-0.5 rounded-2xl bg-white will-change-transform"
                  />
                </div>
              </button>
            </div>

            <div
              ref={mobileContentRef}
              aria-hidden={!isOpen}
              className="p-6 pt-2 flex h-full justify-between flex-col gap-5 overflow-auto invisible opacity-0 pointer-events-none"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.href);
                  }}
                  className="mobile-nav-item flex justify-between items-center border-b border-white/10 pb-3 will-change-transform"
                >
                  <span className="text-3xl">{item.label}</span>
                  <span className="text-xl text-stone-400">+</span>
                </a>
              ))}

              <a
                href="#footer"
                onClick={(e) => {
                  e.preventDefault();
                  setIsOpen(false);
                  if (onOpenContact) {
                    onOpenContact();
                  } else {
                    scrollTo("#footer");
                  }
                }}
                className="mobile-nav-item flex justify-between items-center border-b border-white/10 pb-3 will-change-transform"
              >
                <span className="text-3xl">Contact</span>
                <span className="text-xl text-amber-400">+</span>
              </a>

              <div className="flex-1" />

              <div className="mobile-nav-footer flex flex-col items-center gap-2 text-center will-change-transform">
                <span className="text-xl">👋 Nice to see you!</span>
                <p className="text-stone-400 text-sm">
                  I&apos;m Agung Nurdiansyah, software engineer based in Cimahi,
                  Indonesia.
                </p>
                <span className="text-xs text-stone-500">
                  Made by Agung © {new Date().getFullYear()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BackdropBlur isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </nav>
  );
}
