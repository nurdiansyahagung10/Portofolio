"use client";

import { ArrowLeftStroke, ArrowRightStroke, ArrowUpStroke } from "@boxicons/react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import TextAnimate from "./textAnimate";
import ButtonAnimate from "./buttonAnimate";
import ParallaxHover from "./paralaxHover";
import { Spotlight } from "@/components/ui/spotlight";
import { playFair } from "../lib/font";
import { smoothScrollTo } from "../lib/smoothScroll";

type Props = {
    ready: boolean;
    explored?: boolean;
    onExplore?: (target?: string) => void;
    onBackHome?: () => void;
    onOpenCv?: () => void;
};

const PREVIEW_IMAGES = [
    "/images/projects/focom-1.png",
    "/images/projects/pixzart.png",
    "/images/projects/class-ledger-1.png",
    "/images/projects/wedding-rsvp-1.png",
    "/images/projects/drone-telemetry-cover.svg",
    "/images/projects/pixzart-4.png",
    "/images/projects/focom-3.png",
];

// Cloned first & last slides for true seamless infinite drag in both directions
const LOOP_PREVIEW_IMAGES = [
    PREVIEW_IMAGES[PREVIEW_IMAGES.length - 1],
    ...PREVIEW_IMAGES,
    PREVIEW_IMAGES[0],
];

const FILM_GRAIN_SVG =
    "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export default function Hero({
    ready,
    explored = true,
    onExplore,
    onBackHome,
    onOpenCv,
}: Props) {
    const [portraitMode, setPortraitMode] = useState(false);
    const [isDraggingPreview, setIsDraggingPreview] = useState(false);
    const previewViewportRef = useRef<HTMLDivElement>(null);
    const previewTrackRef = useRef<HTMLDivElement>(null);
    const previewSlideRef = useRef(1);
    const dragStartYRef = useRef<number | null>(null);
    const dragSlideHeightRef = useRef(0);
    const exploredRef = useRef(explored);

    useEffect(() => {
        exploredRef.current = explored;
    }, [explored]);

    const headerRef = useRef<HTMLElement>(null);
    const heroStageRef = useRef<HTMLDivElement>(null);
    const heroCopyParallaxRef = useRef<HTMLDivElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);
    const glowDriftRef = useRef<HTMLDivElement>(null);
    const spot1Ref = useRef<HTMLDivElement>(null);
    const spot2Ref = useRef<HTMLDivElement>(null);
    const portraitStageRef = useRef<HTMLDivElement>(null);
    const portraitDriftRef = useRef<HTMLDivElement>(null);
    const posterOverlayRef = useRef<HTMLDivElement>(null);
    const rippleRing1Ref = useRef<HTMLDivElement>(null);
    const rippleRing2Ref = useRef<HTMLDivElement>(null);
    const storyRef = useRef<HTMLDivElement>(null);
    const hasInteractedRef = useRef(false);

    const scrollTo = useCallback((target: string) => {
        smoothScrollTo(target);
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

    const slidePreviewBy = useCallback((step: number) => {
        const track = previewTrackRef.current;
        const viewport = previewViewportRef.current;
        if (!track || !viewport) return;

        const h = viewport.clientHeight;
        const count = PREVIEW_IMAGES.length;

        gsap.killTweensOf(track);
        if (previewSlideRef.current <= 0) {
            previewSlideRef.current = count;
            gsap.set(track, { y: -count * h });
        } else if (previewSlideRef.current >= count + 1) {
            previewSlideRef.current = 1;
            gsap.set(track, { y: -h });
        }

        const nextSlide = previewSlideRef.current + step;
        previewSlideRef.current = nextSlide;

        gsap.to(track, {
            y: -nextSlide * h,
            duration: 0.55,
            ease: "expo.out",
            overwrite: "auto",
            onComplete: () => {
                if (previewSlideRef.current <= 0) {
                    previewSlideRef.current = count;
                    gsap.set(track, { y: -count * h });
                } else if (previewSlideRef.current >= count + 1) {
                    previewSlideRef.current = 1;
                    gsap.set(track, { y: -h });
                }
            },
        });
    }, []);

    // Initialize seamless infinite vertical drag & wheel track position
    useEffect(() => {
        const track = previewTrackRef.current;
        const viewport = previewViewportRef.current;
        if (!track || !viewport) return;

        const syncTrack = () => {
            const h = viewport.clientHeight;
            gsap.set(track, { y: -previewSlideRef.current * h });
        };

        syncTrack();
        const ro = new ResizeObserver(syncTrack);
        ro.observe(viewport);

        let isWheelLocked = false;
        let accumulatedDelta = 0;
        let unlockTimer: ReturnType<typeof setTimeout> | null = null;

        const handleEnter = () => window.lenis?.stop();
        const handleLeave = () => window.lenis?.start();

        const handleWheel = (e: WheelEvent) => {
            e.preventDefault();
            e.stopPropagation();
            if (isWheelLocked || dragStartYRef.current !== null) return;

            accumulatedDelta += e.deltaY;
            if (Math.abs(accumulatedDelta) < 55) return;

            isWheelLocked = true;
            slidePreviewBy(accumulatedDelta > 0 ? 1 : -1);
            accumulatedDelta = 0;

            unlockTimer = setTimeout(() => {
                isWheelLocked = false;
            }, 240);
        };

        viewport.addEventListener("mouseenter", handleEnter);
        viewport.addEventListener("mouseleave", handleLeave);
        viewport.addEventListener("wheel", handleWheel, { passive: false });

        return () => {
            ro.disconnect();
            if (unlockTimer) clearTimeout(unlockTimer);
            window.lenis?.start();
            viewport.removeEventListener("mouseenter", handleEnter);
            viewport.removeEventListener("mouseleave", handleLeave);
            viewport.removeEventListener("wheel", handleWheel);
        };
    }, [explored, slidePreviewBy]);

    // 120fps GPU-driven vertical pointer drag handlers (zero React re-renders during drag)
    const handlePreviewPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        const viewport = previewViewportRef.current;
        const track = previewTrackRef.current;
        if (!viewport || !track) return;

        e.currentTarget.setPointerCapture(e.pointerId);
        gsap.killTweensOf(track);

        const count = PREVIEW_IMAGES.length;
        if (previewSlideRef.current <= 0) previewSlideRef.current = count;
        if (previewSlideRef.current >= count + 1) previewSlideRef.current = 1;

        const h = viewport.clientHeight;
        dragSlideHeightRef.current = h;
        dragStartYRef.current = e.clientY;
        gsap.set(track, { y: -previewSlideRef.current * h });
        setIsDraggingPreview(true);
    };

    const handlePreviewPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (dragStartYRef.current === null || !previewTrackRef.current) return;
        const h = dragSlideHeightRef.current || previewViewportRef.current?.clientHeight || 64;
        const rawDelta = e.clientY - dragStartYRef.current;
        // Clamp drag to 1 slide height so it never exposes empty space
        const clampedDelta = Math.max(-h * 0.95, Math.min(h * 0.95, rawDelta));
        gsap.set(previewTrackRef.current, {
            y: -previewSlideRef.current * h + clampedDelta,
        });
    };

    const handlePreviewPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
        if (dragStartYRef.current === null || !previewTrackRef.current) return;
        const delta = e.clientY - dragStartYRef.current;

        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
        }
        dragStartYRef.current = null;
        setIsDraggingPreview(false);

        if (delta < -14 || Math.abs(delta) < 6) {
            slidePreviewBy(1);
        } else if (delta > 14) {
            slidePreviewBy(-1);
        } else {
            slidePreviewBy(0);
        }
    };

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
            const s1X = spot1Ref.current
                ? gsap.quickTo(spot1Ref.current, "x", { duration: 1.15, ease: "power3.out" })
                : null;
            const s1Y = spot1Ref.current
                ? gsap.quickTo(spot1Ref.current, "y", { duration: 1.15, ease: "power3.out" })
                : null;
            const s2X = spot2Ref.current
                ? gsap.quickTo(spot2Ref.current, "x", { duration: 1.45, ease: "power2.out" })
                : null;
            const s2Y = spot2Ref.current
                ? gsap.quickTo(spot2Ref.current, "y", { duration: 1.45, ease: "power2.out" })
                : null;

            const handleMove = (e: MouseEvent) => {
                const rect = stage.getBoundingClientRect();
                const nx = (e.clientX - rect.left) / rect.width - 0.5;
                const ny = (e.clientY - rect.top) / rect.height - 0.5;
                pX(nx * -22);
                pY(ny * -12);
                pRot(nx * 1.6);
                gX(nx * 40);
                gY(ny * 18);
                s1X?.(nx * -26);
                s1Y?.(ny * -14);
                s2X?.(nx * 34);
                s2Y?.(ny * 18);
            };

            const handleLeave = () => {
                pX(0);
                pY(0);
                pRot(0);
                gX(0);
                gY(0);
                s1X?.(0);
                s1Y?.(0);
                s2X?.(0);
                s2Y?.(0);
            };

            stage.addEventListener("mousemove", handleMove, { passive: true });
            stage.addEventListener("mouseleave", handleLeave);

            return () => {
                stage.removeEventListener("mousemove", handleMove);
                stage.removeEventListener("mouseleave", handleLeave);
            };
        }, heroStageRef);

        return () => ctx.revert();
    }, [explored]);

    // Initial hidden states before preloader completes or when returning to Hero landing
    useEffect(() => {
        if (!headerRef.current || explored) return;
        gsap.registerPlugin(ScrollTrigger);
        hasInteractedRef.current = false;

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
    }, [explored]);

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
                    if (exploredRef.current) {
                        window.lenis?.start();
                        document.body.classList.remove("overflow-y-hidden");
                    }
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

            if (heroStageRef.current && heroCopyParallaxRef.current) {
                gsap.to(heroCopyParallaxRef.current, {
                    yPercent: -14,
                    ease: "none",
                    scrollTrigger: {
                        trigger: heroStageRef.current,
                        start: "top top",
                        end: "bottom top",
                        scrub: 1,
                        invalidateOnRefresh: true,
                    },
                });
            }

            if (heroStageRef.current && portraitStageRef.current) {
                gsap.to(portraitStageRef.current, {
                    yPercent: 10,
                    ease: "none",
                    scrollTrigger: {
                        trigger: heroStageRef.current,
                        start: "top top",
                        end: "bottom top",
                        scrub: 1,
                        invalidateOnRefresh: true,
                    },
                });
            }

            if (storyRef.current) {
                gsap.fromTo(
                    storyRef.current,
                    {
                        clipPath: "ellipse(155% 100% at 50% 100%)",
                    },
                    {
                        clipPath: "ellipse(260% 100% at 50% 100%)",
                        ease: "none",
                        scrollTrigger: {
                            trigger: storyRef.current,
                            start: "top bottom",
                            end: "center center",
                            scrub: 1,
                            invalidateOnRefresh: true,
                        },
                    }
                );
            }

            animUp.forEach((el) => {
                if (el.getBoundingClientRect().bottom < 0) {
                    gsap.set(el, { y: 0, opacity: 1 });
                    return;
                }
                gsap.set(el, { y: 40, opacity: 0 });
                const play = () =>
                    gsap.to(el, {
                        y: 0,
                        opacity: 1,
                        duration: 0.8,
                        ease: "power3.out",
                        overwrite: "auto",
                    });
                ScrollTrigger.create({
                    trigger: el,
                    start: "top 90%",
                    once: true,
                    onEnter: play,
                    onEnterBack: play,
                });
            });

            animBlob.forEach((el) => {
                if (el.getBoundingClientRect().bottom < 0) {
                    gsap.set(el, { scale: 1, opacity: 1 });
                    return;
                }
                gsap.set(el, { scale: 0.82, opacity: 0 });
                const play = () =>
                    gsap.to(el, {
                        scale: 1,
                        opacity: 1,
                        duration: 0.65,
                        ease: "back.out(1.4)",
                        overwrite: "auto",
                    });
                ScrollTrigger.create({
                    trigger: el,
                    start: "top 92%",
                    once: true,
                    onEnter: play,
                    onEnterBack: play,
                });
            });
        }, headerRef);

        return () => ctx.revert();
    }, [ready, explored]);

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
                    scale: 0,
                    opacity: 0,
                    duration: 0.38,
                    ease: "power3.in",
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
        <header ref={headerRef} className={explored ? "bg-stone-950 overflow-x-clip" : "bg-stone-200 h-svh overflow-hidden relative"}>
            {/* Page 1: Standalone Full-Viewport Hero Landing (shown until "See more" is clicked) */}
            {!explored && (
            <div
                ref={heroStageRef}
                data-nav-theme="light"
                className="relative z-10 h-svh w-full overflow-hidden bg-stone-200 flex flex-col justify-center"
            >
                {/* Staggered Parallax Spotlights (in front of portrait z-10, behind text z-30 & navbar z-40) */}
                <div
                    ref={spot1Ref}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-25 will-change-transform"
                >
                    <Spotlight
                        className="-top-40 absolute left-0 md:-top-30 md:-left-40"
                        fill="white"
                        style={{
                            animationDelay: "0.25s",
                            animationDuration: "2.1s",
                            animationTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                        }}
                    />
                </div>
                <div
                    ref={spot2Ref}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-25 will-change-transform"
                >
                    <Spotlight
                        className="-top-40 absolute left-0 md:-top-40 md:left-90"
                        fill="white"
                        style={{
                            animationDelay: "0.7s",
                            animationDuration: "2.5s",
                            animationTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                    />
                </div>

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
                        className="absolute w-40 h-40 rounded-full border border-amber-500/35 opacity-0 will-change-transform"
                    />
                </div>

                {/* Expanded Centered Cutout Portrait Layer (Revealed on Click, behind Spotlight z-25) */}
                <div
                    ref={portraitStageRef}
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center items-end h-full overflow-hidden opacity-0 will-change-transform"
                >
                    <div
                        ref={portraitDriftRef}
                        className="relative h-[58svh] w-[145vw] sm:h-[82vh] sm:w-[96vw] md:h-[91vh] max-w-[1200px] shrink-0 will-change-transform"
                    >
                        <Image
                            src="/images/df.png"
                            alt="Agung Nurdiansyah full studio portrait"
                            fill
                            priority
                            sizes="(max-width: 640px) 145vw, (max-width: 768px) 96vw, 1200px"
                            className="object-contain object-bottom mix-blend-multiply contrast-[1.05] saturate-[0.92] select-none"
                        />
                    </div>
                </div>

                {/* Cohesive Warm Amber Atmospheric Bottom Glow */}
                <div
                    ref={glowRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 -bottom-24 z-25 h-[38vh] opacity-80 will-change-transform"
                >
                    <div
                        ref={glowDriftRef}
                        className="relative h-full w-full will-change-transform"
                    >
                        <div
                            className="absolute left-[6%] bottom-0 h-[32vh] w-[64vw] rounded-full blur-[90px] opacity-65"
                            style={{
                                background:
                                    "radial-gradient(ellipse at 45% 78%, rgba(245,158,11,0.55) 0%, rgba(217,119,6,0.28) 45%, rgba(245,245,244,0) 100%)",
                            }}
                        />
                        <div
                            className="absolute right-[6%] -bottom-6 h-[26vh] w-[50vw] rounded-full blur-[95px] opacity-50"
                            style={{
                                background:
                                    "radial-gradient(ellipse at 55% 78%, rgba(251,191,36,0.45) 0%, rgba(245,158,11,0.2) 50%, rgba(245,245,244,0) 100%)",
                            }}
                        />
                    </div>
                </div>

                {/* Poster Mode Editorial Overlay (Left Quick FYI + Right Snapshot & Back) */}
                <div
                    ref={posterOverlayRef}
                    className={`absolute inset-0 z-30 w-full max-w-[1440px] mx-auto px-6 sm:px-10 md:px-14 pt-20 md:pt-24 pb-16 md:pb-20 flex flex-col justify-between md:grid md:grid-cols-12 md:items-center opacity-0 ${portraitMode ? "pointer-events-auto" : "pointer-events-none"
                        }`}
                >
                    {/* Left: Editorial Quick FYI */}
                    <div className="md:col-span-4 flex flex-col items-start gap-3 md:gap-4">
                        <span className="text-xs text-stone-500">
                            Quick / fyi
                        </span>
                        <p
                            className={`${playFair.className} text-3xl sm:text-4xl lg:text-[2.85rem] font-normal tracking-[-0.025em] leading-[1.06] text-stone-900`}
                        >
                            Agung
                            <br />
                            <span className="italic">Nurdiansyah</span>
                        </p>
                        <div className="h-px w-10 bg-stone-400/70" />
                        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed max-w-[265px]">
                            Usually called <span className="text-stone-900 font-medium">Yasya</span> — a Fullstack Developer &amp; Designer from Cimahi turning real-world ideas into clean, fast web systems.
                        </p>
                        <div className="flex flex-wrap items-center gap-5 pt-1 text-xs text-stone-800">
                            <a
                                href="https://www.linkedin.com/search/results/all/?keywords=Agung%20Nurdiansyah"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group hover-target hover-blob inline-flex items-center gap-1 border-b border-stone-400 hover:border-stone-950 pb-0.5 md:cursor-none transition-colors"
                            >
                                <span>LinkedIn</span>
                                <span>↗</span>
                            </a>
                            <a
                                href="https://www.instagram.com/i_yansea"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group hover-target hover-blob inline-flex items-center gap-1 border-b border-stone-400 hover:border-stone-950 pb-0.5 md:cursor-none transition-colors"
                            >
                                <span>Instagram</span>
                                <span>↗</span>
                            </a>
                            <a
                                href="https://github.com/nurdiansyahagung10"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group hover-target hover-blob inline-flex items-center gap-1 border-b border-stone-400 hover:border-stone-950 pb-0.5 md:cursor-none transition-colors"
                            >
                                <span>GitHub</span>
                                <span>↗</span>
                            </a>
                        </div>
                    </div>

                    <div className="hidden md:block md:col-span-5" />

                    {/* Right: Concise FYI Facts (Desktop) + Back Button */}
                    <div className="md:col-span-3 flex flex-col items-center md:items-end justify-end md:justify-between md:min-h-[38vh] mb-2 md:mb-0">
                        <div className="hidden md:flex flex-col w-full max-w-[240px] text-right divide-y divide-stone-300/80">
                            <div className="pb-3">
                                <span className="block text-xs text-stone-500">
                                    Currently
                                </span>
                                <span className="mt-0.5 block text-sm text-stone-900">
                                    Student · Freelancer
                                </span>
                            </div>
                            <div className="py-3">
                                <span className="block text-xs text-stone-500">
                                    Experience
                                </span>
                                <span className="mt-0.5 block text-sm text-stone-900">
                                    3+ Years · 48+ Projects
                                </span>
                            </div>
                            <div className="py-3">
                                <span className="block text-xs text-stone-500">
                                    Core Craft
                                </span>
                                <span className="mt-0.5 block text-sm text-stone-900">
                                    Next.js, Laravel &amp; UI Systems
                                </span>
                            </div>
                            <div className="pt-3">
                                <span className="block text-xs text-stone-500">
                                    Availability
                                </span>
                                <span className="mt-0.5 block text-sm text-stone-900">
                                    Freelance &amp; Full-Time
                                </span>
                            </div>
                        </div>

                        <div className="md:mt-8">
                            <ParallaxHover strength={0.6}>
                                <button
                                    type="button"
                                    onClick={handleTogglePortrait}
                                    className="hover-target hover-blob md:cursor-none inline-flex items-center gap-2 rounded-full bg-stone-950/90 backdrop-blur-md text-stone-100 px-5 py-2.5 text-xs tracking-wide border border-white/10 shadow-[0_12px_28px_rgba(0,0,0,0.2)] hover:bg-stone-900 transition-colors"
                                >
                                    <span>✕</span>
                                    <span>Back</span>
                                </button>
                            </ParallaxHover>
                        </div>
                    </div>
                </div>

                {/* Center 3-Line Editorial Statement + Swapped Inline Capsules */}
                <div
                    ref={heroCopyParallaxRef}
                    className={`relative z-30 container mx-auto max-w-5xl px-6 flex flex-col items-center text-center will-change-transform ${portraitMode ? "pointer-events-none" : "pointer-events-auto"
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
                            <span className="ripple-item inline-block italic font-normal will-change-transform">
                                Agung
                            </span>{" "}
                            <span className="ripple-item hero-pill inline-block align-middle mx-1 md:mx-2 will-change-transform">
                                <motion.div
                                    whileHover={{ scale: 1.08, rotate: -2 }}
                                    transition={{ type: "spring", stiffness: 380, damping: 20 }}
                                    role="region"
                                    aria-label="Featured work previews"
                                    className="relative inline-flex align-middle -translate-y-1 w-[1.75em] h-[0.95em] rounded-full bg-stone-950 p-[1.5px] sm:p-[3px] shadow-[0_8px_20px_rgba(28,25,23,0.18)] md:cursor-none"
                                >
                                    <div
                                        ref={previewViewportRef}
                                        data-lenis-prevent
                                        data-cursor-text="Drag / Scroll"
                                        onPointerDown={handlePreviewPointerDown}
                                        onPointerMove={handlePreviewPointerMove}
                                        onPointerUp={handlePreviewPointerEnd}
                                        onPointerCancel={handlePreviewPointerEnd}
                                        className={`hover-target w-full h-full overflow-hidden rounded-full touch-none select-none ${
                                            isDraggingPreview ? "cursor-grabbing" : "cursor-grab"
                                        } md:cursor-none`}
                                    >
                                        <div
                                            ref={previewTrackRef}
                                            className="flex flex-col h-full w-full will-change-transform"
                                        >
                                            {LOOP_PREVIEW_IMAGES.map((image, index) => (
                                                <div
                                                    key={`${image}-${index}`}
                                                    className="relative w-full h-full overflow-hidden shrink-0"
                                                >
                                                    <Image
                                                        src={image}
                                                        alt={`Selected project preview ${index + 1}`}
                                                        fill
                                                        unoptimized
                                                        draggable={false}
                                                        sizes="160px"
                                                        className="object-cover pointer-events-none select-none"
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            </span>
                            <span className="ripple-item inline-block will-change-transform">
                                ,
                            </span>
                        </span>

                        {/* Line 2: Mobile: "a [photo] Fullstack / Developer" · Desktop: "a Fullstack [photo] Developer" */}
                        <span className="hero-line flex flex-wrap justify-center items-center gap-x-[0.24em] sm:block will-change-transform">
                            <span className="ripple-item inline-block order-1 will-change-transform">
                                a
                            </span>{" "}
                            <span className="ripple-item inline-block order-3 will-change-transform">
                                Fullstack
                            </span>{" "}
                            <span className="center-trigger-pill hero-pill inline-block align-middle order-2 mx-0.5 sm:mx-1 md:mx-2 will-change-transform">
                                <motion.button
                                    type="button"
                                    onClick={handleTogglePortrait}
                                    whileHover={{ scale: 1.12, rotate: 2 }}
                                    whileTap={{ scale: 0.94 }}
                                    transition={{ type: "spring", stiffness: 380, damping: 18 }}
                                    aria-label="Expand portrait view"
                                    data-cursor-text="Click me"
                                    className="hover-target hover-blob relative inline-flex align-middle sm:-translate-y-1 w-[1.75em] h-[0.95em] rounded-full bg-stone-950 p-[1.5px] sm:p-[3px] shadow-[0_8px_20px_rgba(28,25,23,0.18)] overflow-hidden md:cursor-none transition-shadow duration-300"
                                >
                                    <span className="relative w-full h-full rounded-full overflow-hidden bg-stone-200">
                                        <Image
                                            src="/images/fsa.png"
                                            alt="Agung Nurdiansyah — click to expand"
                                            fill
                                            priority
                                            sizes="130px"
                                            className="object-cover object-top scale-125 grayscale contrast-110 hover:grayscale-0 transition-[filter] duration-500"
                                        />
                                    </span>
                                </motion.button>
                            </span>{" "}
                            <span className="ripple-item inline-block italic font-normal order-4 will-change-transform">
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
                                    className="hover-target relative inline-flex align-middle -translate-y-1 w-[1.75em] h-[0.95em] rounded-full bg-stone-950 p-[1.5px] sm:p-[3px] shadow-[0_8px_20px_rgba(28,25,23,0.18)] overflow-hidden"
                                >
                                    <span className="relative w-full h-full rounded-full overflow-hidden">
                                        <Image
                                            src="/images/hero-indonesia.jpg"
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

                    {/* See More CTA (triggers unified curved black arch rise) */}
                    <div className="ripple-item hero-reveal mt-5 flex items-center justify-center will-change-transform">
                        <button
                            type="button"
                            onClick={() =>
                                onExplore ? onExplore("#story") : scrollTo("#story")
                            }
                            className="mt-5 border hover-target hover-blob md:cursor-none border-stone-300 rounded-4xl pe-2 ps-3 py-2 flex justify-between gap-2 items-center"
                        >
                            <span>Let&apos;s explore</span>
                            <ParallaxHover className="rounded-full p-1 bg-black text-white">
                                <ArrowLeftStroke />
                            </ParallaxHover>
                        </button>
                    </div>
                </div>
            </div>
            )}

            {/* Page 2 Intro: Dark Story Band (mounts cleanly at top of portfolio after "See more") */}
            {explored && (
            <div
                id="story"
                ref={storyRef}
                data-nav-theme="dark"
                className="relative z-30 w-full pt-24 md:pt-30 flex items-center justify-center flex-col pb-16 md:pb-24 bg-stone-950"
            >
                <div className="text-white md:px-20 px-5 text-center bg-stone-950 gap-10 md:gap-15 flex flex-col">
                    {onBackHome && (
                        <div className="flex justify-center">
                            <ParallaxHover strength={0.35}>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setPortraitMode(false);
                                        onBackHome();
                                    }}
                                    className="group hover-target hover-blob inline-flex items-center gap-2.5 py-1 text-sm text-stone-400 hover:text-stone-100 transition-colors duration-300 md:cursor-none"
                                >
                                    <span className="inline-flex items-center justify-center transition-transform duration-300 group-hover:-translate-x-1">
                                        <ArrowUpStroke className=" w-4 h-4" />
                                    </span>
                                    <span className="relative pb-0.5 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:bg-stone-700 after:transition-colors after:duration-300 group-hover:after:bg-stone-100">
                                        Click To Back
                                    </span>
                                </button>
                            </ParallaxHover>
                        </div>
                    )}
                    <div className="flex flex-col gap-12 md:gap-24">
                        <div
                            className={`xl:text-4xl md:text-3xl text-2xl leading-snug md:px-0 sm:px-15 xl:px-40 ${playFair.className}`}
                        >
                            <TextAnimate text="I'm Agung — a Full Stack Developer transforming ideas into fast, scalable, and immersive digital systems that merge creativity with engineering precision." />
                        </div>
                        <div className="text-sm sm:text-base md:text-lg text-stone-300 md:text-white md:px-20">
                            <p className="animup px-2 sm:px-6">
                                I turn complex ideas into scalable SaaS platforms, intelligent
                                AI products, and immersive 3D
                            </p>
                            <p className="animup px-2 sm:px-0">
                                web experiences using technologies like Next.js, Node.js, and
                                Three.js.
                            </p>
                        </div>
                    </div>

                    <div className="flex justify-center">
                        <ParallaxHover>
                            <button
                                type="button"
                                onClick={() => onOpenCv?.()}
                                className="inline-flex animblob items-center justify-center group gap-1 md:cursor-none"
                            >
                                <ButtonAnimate
                                    value="View My CV"
                                    className="py-3! px-6! hover-target hover-blob text-black! bg-amber-500!"
                                />
                                <span className="inline-flex items-center justify-center rounded-full -rotate-45 group-hover:text-black! transition duration-500 group-hover:-rotate-180 group-hover:bg-white! bg-amber-500 p-3 text-black">
                                    <ArrowRightStroke />
                                </span>
                            </button>
                        </ParallaxHover>
                    </div>
                </div>

                <div className="gap-6 mt-16 md:mt-24 text-white pb-6 mb-5 w-full border-stone-600 border-b">
                    <div className="px-5 md:px-20 text-xs sm:text-sm md:text-base flex items-center justify-between md:justify-around">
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
            )}
        </header>
    );
}
