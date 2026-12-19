"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Hero from "./components/hero";
import Navbar from "./components/navbar";
import SmoothScrollProvider from "./components/smoothScrollProvider";
import About from "./section/about";
import Github from "./section/github";
import Timeline from "./section/timeline";
import Project from "./section/project";
import Skill from "./section/skill";
import Stack from "./section/stack";
import Certifications from "./section/certifications";
import Footer from "./section/footer";
import Preloader from "./components/preLoader";
import CustomCursor from "./components/cursor";
import ContactModal from "./components/contactModal";
import CvModal from "./components/cvModal";
import { smoothScrollTo } from "./lib/smoothScroll";

const HIDDEN_BOTTOM_ARCH = "ellipse(75% 0% at 50% 100%)";
const RESTING_ARCH = "ellipse(75% 9% at 50% 100%)";
const FULL_COVER_ARCH = "ellipse(195% 160% at 50% 100%)";

export default function Home() {
  const [ready, setReady] = useState(false);
  const [explored, setExplored] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);

  const mainRef = useRef<HTMLElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const pageContentRef = useRef<HTMLDivElement>(null);
  const transitioningRef = useRef(false);

  const handlePreloaderFinish = useCallback(() => setReady(true), []);
  const handleOpenContact = useCallback(() => setContactOpen(true), []);
  const handleCloseContact = useCallback(() => setContactOpen(false), []);
  const handleOpenCv = useCallback(() => setCvOpen(true), []);
  const handleCloseCv = useCallback(() => setCvOpen(false), []);

  // Support returning directly from /projects/[slug] or /timeline/[slug] via /?section=work|exp
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const section = params.get("section");
    if (!section) return;

    const raf = requestAnimationFrame(() => {
      if (curtainRef.current) {
        gsap.set(curtainRef.current, {
          display: "none",
          opacity: 0,
          pointerEvents: "none",
        });
      }
      setReady(true);
      setExplored(true);

      // Clean URL without reloading
      window.history.replaceState({}, "", "/");

      // Scroll directly to the requested section once portfolio sections mount
      setTimeout(() => {
        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.refresh();
        window.lenis?.start();
        window.lenis?.resize();
        const el = document.getElementById(section);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (window.lenis) {
            window.lenis.scrollTo(top, { immediate: true });
          } else {
            window.scrollTo({ top, behavior: "auto" });
          }
        }
      }, 120);
    });

    return () => cancelAnimationFrame(raf);
  }, []);

  // Lock page scroll & hide scrollbar while on the initial landing page
  useEffect(() => {
    if (!explored) {
      window.lenis?.stop();
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      window.lenis?.start();
    }

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [explored]);

  // Rise the curved black arch smoothly from the very bottom edge when the preloader finishes
  useEffect(() => {
    const curtain = curtainRef.current;
    if (!curtain || explored || transitioningRef.current) return;

    if (!ready) {
      gsap.set(curtain, {
        display: "block",
        opacity: 1,
        zIndex: 30,
        clipPath: HIDDEN_BOTTOM_ARCH,
        pointerEvents: "none",
      });
      return;
    }

    gsap.fromTo(
      curtain,
      {
        display: "block",
        opacity: 1,
        zIndex: 30,
        clipPath: HIDDEN_BOTTOM_ARCH,
        pointerEvents: "none",
      },
      {
        clipPath: RESTING_ARCH,
        duration: 0.95,
        delay: 0.12,
        ease: "power4.out",
        onComplete: () => {
          gsap.set(curtain, { pointerEvents: "auto" });
        },
      }
    );
  }, [explored, ready]);

  // Unified curved black arch surges upward ("wush") from Hero's bottom edge into Portfolio
  const handleExplore = useCallback(
    (target?: string) => {
      if (explored) {
        if (target) {
          smoothScrollTo(target);
        }
        return;
      }

      if (transitioningRef.current) return;
      transitioningRef.current = true;

      const curtain = curtainRef.current;
      if (!curtain) {
        setExplored(true);
        transitioningRef.current = false;
        return;
      }

      gsap.registerPlugin(ScrollTrigger);

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(curtain, {
            display: "none",
            opacity: 0,
            zIndex: 30,
            pointerEvents: "none",
          });
          transitioningRef.current = false;
          ScrollTrigger.refresh();
          window.lenis?.resize();
        },
      });

      tl.set(curtain, {
        display: "block",
        opacity: 1,
        zIndex: 60,
        pointerEvents: "none",
      })
        // Phase 1: The existing Hero black arch expands seamlessly across the entire screen
        .to(curtain, {
          clipPath: FULL_COVER_ARCH,
          duration: 0.78,
          ease: "power4.inOut",
        })
        // Midpoint while screen is 100% jet-black: mount Portfolio page
        .call(() => {
          document.documentElement.style.overflow = "";
          document.body.style.overflow = "";
          window.scrollTo({ top: 0, behavior: "auto" });
          setExplored(true);

          requestAnimationFrame(() => {
            window.lenis?.start();
            if (target && target !== "#story") {
              const targetEl = document.querySelector<HTMLElement>(target);
              if (targetEl) {
                const top =
                  targetEl.getBoundingClientRect().top + window.scrollY;
                if (window.lenis) {
                  window.lenis.scrollTo(top, { immediate: true });
                } else {
                  window.scrollTo({ top, behavior: "auto" });
                }
              }
            } else {
              window.lenis?.scrollTo(0, { immediate: true });
            }
            ScrollTrigger.refresh();
            window.lenis?.resize();
          });
        })
        // Phase 2: Curtain dissolves seamlessly into #story's stone-950 surface
        .to(
          curtain,
          {
            opacity: 0,
            duration: 0.55,
            ease: "power2.out",
          },
          "+=0.14"
        );
    },
    [explored]
  );

  // Smooth reverse transition back to Hero landing: softly dissolve portfolio content into darkness, then lower the curved arch
  const handleBackToHome = useCallback(() => {
    if (!explored || transitioningRef.current) return;
    transitioningRef.current = true;

    const mainEl = mainRef.current;
    const curtain = curtainRef.current;
    const content = pageContentRef.current;
    if (!curtain) {
      setExplored(false);
      transitioningRef.current = false;
      return;
    }

    // Apply solid stone-950 double-bg ONLY during the #story back fade-out, not globally on layout
    if (mainEl) mainEl.style.backgroundColor = "#0c0a09";

    const tl = gsap.timeline({
      onComplete: () => {
        if (content) gsap.set(content, { clearProps: "opacity,transform" });
        if (mainEl) mainEl.style.backgroundColor = "";
        gsap.set(curtain, { zIndex: 30, pointerEvents: "auto" });
        transitioningRef.current = false;
      },
    });

    // Phase 1: Elements softly dissolve into solid stone-950 double-bg (zero background fading)
    if (content) {
      tl.to(
        content,
        {
          opacity: 0,
          y: 28,
          duration: 0.45,
          ease: "power2.inOut",
        },
        0
      );
    }

    // Midpoint: snap solid black curtain over solid black bg, restore layout bg, then swap to Hero
    tl.set(curtain, {
      display: "block",
      opacity: 1,
      zIndex: 60,
      pointerEvents: "none",
      clipPath: FULL_COVER_ARCH,
    })
      .call(() => {
        window.lenis?.stop();
        window.scrollTo({ top: 0, behavior: "auto" });
        if (content) gsap.set(content, { opacity: 1, y: 0 });
        if (mainEl) mainEl.style.backgroundColor = "";
        setExplored(false);
      })
      // Phase 2: Curved black arch glides smoothly down into Hero's exact bottom resting curve
      .to(
        curtain,
        {
          clipPath: RESTING_ARCH,
          duration: 0.9,
          ease: "power4.out",
        },
        "+=0.05"
      );
  }, [explored]);

  return (
    <MotionConfig reducedMotion="user">
      <main ref={mainRef}>
        <CustomCursor />
        <SmoothScrollProvider />
        {!ready && <Preloader onFinish={handlePreloaderFinish} />}
        <Navbar
          onOpenContact={handleOpenContact}
          explored={explored}
          onExplore={handleExplore}
        />

        <div ref={pageContentRef}>
          <Hero
            ready={ready}
            explored={explored}
            onExplore={handleExplore}
            onBackHome={handleBackToHome}
            onOpenCv={handleOpenCv}
          />

          {/* Main Portfolio Page — mounts fresh after clicking "See more" */}
          {explored && (
            <>
              <About />
              <Skill />
              <Project />
              <Github />
              <Certifications />
              <Stack />
              <Timeline />
              <Footer onOpenContact={handleOpenContact} />
            </>
          )}
        </div>

        {/* Single Unified Curved Black Arch (Hero bottom curve + forward/back transition curtain) */}
        <div
          ref={curtainRef}
          data-nav-ignore="true"
          role={!explored ? "button" : undefined}
          tabIndex={!explored ? 0 : -1}
          aria-label={!explored ? "Enter portfolio" : undefined}
          onClick={() => {
            if (!explored) handleExplore("#story");
          }}
          onKeyDown={(e) => {
            if (!explored && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              handleExplore("#story");
            }
          }}
          style={{ clipPath: HIDDEN_BOTTOM_ARCH }}
          className={`fixed inset-0 z-30 bg-stone-950 will-change-[clip-path,opacity] ${
            !explored ? "hover-target md:cursor-none" : "pointer-events-none"
          }`}
        />

        <ContactModal
          isOpen={contactOpen}
          onClose={handleCloseContact}
        />
        <CvModal isOpen={cvOpen} onClose={handleCloseCv} />
      </main>
    </MotionConfig>
  );
}
