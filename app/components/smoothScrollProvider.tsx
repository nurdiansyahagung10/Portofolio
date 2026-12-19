"use client";

import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SmoothScrollProvider() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const lenis = new Lenis({
      lerp: 0.075,
      wheelMultiplier: 0.88,
      touchMultiplier: 1.4,
      smoothWheel: true,
    });

    window.lenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const onScrollTriggerRefresh = () => {
      lenis.resize();
    };
    ScrollTrigger.addEventListener("refresh", onScrollTriggerRefresh);

    let refreshTimer: ReturnType<typeof setTimeout> | null = null;
    const scheduleRefresh = () => {
      if (refreshTimer) clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        ScrollTrigger.refresh();
        lenis.resize();
      }, 120);
    };

    // Sync after initial paint, fonts, full load, and any dynamic height change (images / GitHub heatmap / explored mount)
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      lenis.resize();
    });

    window.addEventListener("load", scheduleRefresh);
    document.fonts?.ready?.then(scheduleRefresh);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(scheduleRefresh);
      resizeObserver.observe(document.body);
      resizeObserver.observe(document.documentElement);
    }

    return () => {
      cancelAnimationFrame(rafId);
      if (refreshTimer) clearTimeout(refreshTimer);
      resizeObserver?.disconnect();
      window.removeEventListener("load", scheduleRefresh);
      ScrollTrigger.removeEventListener("refresh", onScrollTriggerRefresh);
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      window.lenis = undefined;
    };
  }, []);

  return null;
}
