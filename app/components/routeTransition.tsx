"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { playFair } from "../lib/font";
import { getProjectBySlug, getTimelineBySlug } from "../data/details";

const BOTTOM_COLLAPSED = "ellipse(75% 0% at 50% 100%)";
const BOTTOM_COVER = "ellipse(195% 160% at 50% 100%)";
const TOP_COVER = "ellipse(195% 160% at 50% 0%)";
const TOP_COLLAPSED = "ellipse(75% 0% at 50% 0%)";

type TransitionMeta = {
  eyebrow: string;
  title: string;
};

function resolveTransitionMeta(url: URL, linkEl: HTMLAnchorElement): TransitionMeta {
  const customTitle = linkEl.dataset.transitionTitle;
  const customEyebrow = linkEl.dataset.transitionEyebrow;
  if (customTitle) {
    return {
      eyebrow: customEyebrow || "Portfolio",
      title: customTitle,
    };
  }

  const path = url.pathname;
  const section = url.searchParams.get("section");

  if (path === "/projects") {
    return {
      eyebrow: "Archive · 48+ Repos",
      title: "All Projects",
    };
  }

  if (path === "/certifications") {
    return {
      eyebrow: "Credentials & Awards",
      title: "All Certifications",
    };
  }

  if (path.startsWith("/projects/")) {
    const slug = path.replace("/projects/", "").split("/")[0];
    const project = getProjectBySlug(slug);
    return {
      eyebrow: project ? `Project · ${project.year}` : "Project",
      title: project?.title || "Project Detail",
    };
  }

  if (path.startsWith("/timeline/")) {
    const slug = path.replace("/timeline/", "").split("/")[0];
    const milestone = getTimelineBySlug(slug);
    return {
      eyebrow: milestone ? `Experience · ${milestone.year}` : "Experience",
      title: milestone?.title || "Milestone Detail",
    };
  }

  if (path === "/") {
    if (section === "work") {
      return { eyebrow: "Portfolio", title: "Selected Projects" };
    }
    if (section === "certifications") {
      return { eyebrow: "Portfolio", title: "Selected Certifications" };
    }
    if (section === "exp") {
      return { eyebrow: "Portfolio", title: "Experience & Journey" };
    }
    return { eyebrow: "Portfolio", title: "Agung Nurdiansyah" };
  }

  return { eyebrow: "Portfolio", title: "Agung Nurdiansyah" };
}

export default function RouteTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const overlayRef = useRef<HTMLDivElement>(null);
  const titleWrapRef = useRef<HTMLDivElement>(null);
  const transitioningRef = useRef(false);
  const waitingForRouteRef = useRef(false);
  const targetPathRef = useRef<string | null>(null);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [meta, setMeta] = useState<TransitionMeta>({
    eyebrow: "Portfolio",
    title: "",
  });

  // Reveal the new page by lifting the curved black curtain upward
  const playExit = () => {
    const overlay = overlayRef.current;
    const titleWrap = titleWrapRef.current;
    if (!overlay || !titleWrap) {
      transitioningRef.current = false;
      waitingForRouteRef.current = false;
      return;
    }

    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    waitingForRouteRef.current = false;

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(overlay, {
          display: "none",
          pointerEvents: "none",
          clipPath: BOTTOM_COLLAPSED,
        });
        gsap.set(titleWrap, { opacity: 0, y: 24 });
        transitioningRef.current = false;
        targetPathRef.current = null;
        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.refresh();
        window.lenis?.resize();
      },
    });

    tl.to(titleWrap, {
      opacity: 0,
      y: -22,
      duration: 0.3,
      ease: "power3.in",
    })
      .set(overlay, { clipPath: TOP_COVER })
      .to(
        overlay,
        {
          clipPath: TOP_COLLAPSED,
          duration: 0.72,
          ease: "power4.inOut",
        },
        "-=0.06"
      );
  };

  // Trigger exit once Next.js commits the new pathname
  useEffect(() => {
    if (!waitingForRouteRef.current) return;
    if (targetPathRef.current && pathname === targetPathRef.current) {
      const timer = setTimeout(() => {
        playExit();
      }, 180);
      return () => clearTimeout(timer);
    }
  }, [pathname]);

  // Global capture-phase click interceptor for internal route links
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
        return;
      }

      let url: URL;
      try {
        url = new URL(rawHref, window.location.origin);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;

      const currentFull = `${window.location.pathname}${window.location.search}`;
      const nextFull = `${url.pathname}${url.search}`;
      if (nextFull === currentFull) return;

      // Intercept navigation and play the curved black curtain + title sequence
      e.preventDefault();
      e.stopPropagation();

      if (transitioningRef.current) return;
      transitioningRef.current = true;

      const overlay = overlayRef.current;
      const titleWrap = titleWrapRef.current;
      if (!overlay || !titleWrap) {
        transitioningRef.current = false;
        router.push(nextFull);
        return;
      }

      const nextMeta = resolveTransitionMeta(url, anchor);
      setMeta(nextMeta);
      targetPathRef.current = url.pathname;

      const tl = gsap.timeline();

      tl.set(overlay, {
        display: "flex",
        pointerEvents: "auto",
        clipPath: BOTTOM_COLLAPSED,
      })
        .set(titleWrap, { opacity: 0, y: 26 })
        // Phase 1: Curved black curtain rises smoothly across screen
        .to(overlay, {
          clipPath: BOTTOM_COVER,
          duration: 0.65,
          ease: "power4.inOut",
        })
        // Phase 2: Page title reveals cleanly in the center of the black curtain
        .to(
          titleWrap,
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            ease: "power3.out",
          },
          "-=0.14"
        )
        // Navigate in background while title holds briefly for readability
        .call(() => {
          waitingForRouteRef.current = true;
          router.push(nextFull);

          // Safety fallback in case pathname stays identical (e.g., query-only change)
          if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
          fallbackTimerRef.current = setTimeout(() => {
            if (waitingForRouteRef.current) {
              playExit();
            }
          }, 900);
        });
    };

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
    };
  }, [router]);

  return (
    <>
      {children}

      {/* Global Curved Black Route Transition Curtain with Centered Page Title */}
      <div
        ref={overlayRef}
        aria-hidden="true"
        data-nav-ignore="true"
        style={{ display: "none", clipPath: BOTTOM_COLLAPSED }}
        className="fixed inset-0 z-[120] bg-stone-950 items-center justify-center px-6 pointer-events-none will-change-[clip-path]"
      >
        <div
          ref={titleWrapRef}
          className="flex flex-col items-center text-center max-w-3xl opacity-0 will-change-transform"
        >
          <div className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.22em] text-stone-400">
            <span>{meta.eyebrow}</span>
          </div>
          <p
            className={`mt-3 text-3xl sm:text-5xl md:text-6xl font-normal tracking-[-0.02em] leading-[1.1] text-stone-100 ${playFair.className}`}
          >
            {meta.title}
          </p>
        </div>
      </div>
    </>
  );
}
