"use client";

import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import TextAnimate from "../components/textAnimate";
import RiseReveal from "../components/riseReveal";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { playFair } from "../lib/font";
import { PROFILE } from "../data/portfolio";

const MARQUEE_ITEMS = PROFILE.marqueeRoles;

export default function About() {
  const [time, setTime] = useState("");
  const outerRef = useRef<HTMLElement>(null);
  const elementRef = useRef<HTMLDivElement>(null);
  const marqueeWrapRef = useRef<HTMLDivElement>(null);
  const textCarousel = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const svgWrapRef = useRef<SVGSVGElement>(null);
  const yearsRef = useRef<HTMLSpanElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const portraitMouseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;

    gsap.registerPlugin(ScrollTrigger);

    let marqueeCleanup: (() => void) | null = null;

    const ctx = gsap.context(() => {
      const card = elementRef.current;
      const path = pathRef.current;
      const carousel = textCarousel.current;
      const marqueeWrap = marqueeWrapRef.current;
      const yearsEl = yearsRef.current;
      const countEl = countRef.current;
      const portrait = portraitRef.current;

      if (path) {
        const length = path.getTotalLength();
        if (length > 0) {
          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });

          gsap.to(path, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: path,
              start: "top 75%",
              end: "bottom 20%",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });
        }
      }

      if (yearsEl) {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: 3,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: yearsEl,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            yearsEl.textContent = `${Math.floor(obj.val)}+`;
          },
        });
      }

      if (countEl) {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: 35,
          duration: 2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: countEl,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            countEl.textContent = `${Math.floor(obj.val)}+`;
          },
        });
      }

      // True bidirectional infinite kinetic marquee (#about)
      // Uses gsap.ticker + modulo wrap so scrolling UP never stalls at 0,
      // with damped scroll-velocity boost, subtle kinetic skew, and hover slow-down.
      if (carousel) {
        const prefersReducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        if (!prefersReducedMotion) {
          const wrapX = gsap.utils.wrap(-50, 0);
          const baseSpeed = 2.3; // % per second (~21.7s per loop)

          let xPercent = 0;
          let targetDir = 1; // +1 = flow left, -1 = flow right
          let currentDir = 1;
          let targetVelocity = 0;
          let smoothVelocity = 0;
          let targetHover = 1;
          let currentHover = 1;
          let isInView = true;

          gsap.set(carousel, { force3D: true, transformOrigin: "50% 50%" });

          ScrollTrigger.create({
            trigger: outer,
            start: "top bottom+=200",
            end: "bottom top-=200",
            onToggle: (self) => {
              isInView = self.isActive;
            },
            onUpdate: (self) => {
              const rawVel = self.getVelocity();
              if (Math.abs(rawVel) > 15) {
                targetDir = rawVel >= 0 ? 1 : -1;
                targetVelocity = gsap.utils.clamp(-14, 14, rawVel / 180);
              }
            },
          });

          const onEnter = () => {
            targetHover = 0.28;
          };
          const onLeave = () => {
            targetHover = 1;
          };

          marqueeWrap?.addEventListener("mouseenter", onEnter);
          marqueeWrap?.addEventListener("mouseleave", onLeave);

          const tick = () => {
            if (!isInView) return;

            const dt = Math.min(gsap.ticker.deltaRatio() / 60, 0.05);

            // Exponential damping for organic inertia & smooth direction reversal
            currentDir += (targetDir - currentDir) * Math.min(1, dt * 6);
            smoothVelocity +=
              (targetVelocity - smoothVelocity) * Math.min(1, dt * 8);
            targetVelocity *= Math.pow(0.06, dt);
            currentHover += (targetHover - currentHover) * Math.min(1, dt * 7);

            const step =
              (baseSpeed * currentDir + smoothVelocity) * currentHover * dt;
            xPercent = wrapX(xPercent - step);

            const skewX = gsap.utils.clamp(-4.5, 4.5, -smoothVelocity * 0.38);

            gsap.set(carousel, { xPercent, skewX });
          };

          gsap.ticker.add(tick);
          marqueeCleanup = () => {
            gsap.ticker.remove(tick);
            marqueeWrap?.removeEventListener("mouseenter", onEnter);
            marqueeWrap?.removeEventListener("mouseleave", onLeave);
          };
        }
      }

      if (svgWrapRef.current) {
        gsap.fromTo(
          svgWrapRef.current,
          { yPercent: -8 },
          {
            yPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: outer,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (portrait) {
        gsap.fromTo(
          portrait,
          { yPercent: -6, scale: 1.08 },
          {
            yPercent: 6,
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger: portrait,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (card) {
        const mm = gsap.matchMedia();

        mm.add("(min-width: 768px)", () => {
          gsap.fromTo(
            card,
            {
              y: 110,
              scale: 0.91,
              borderRadius: "3.5rem",
              transformOrigin: "50% 0%",
            },
            {
              y: 0,
              scale: 1,
              borderRadius: "0rem",
              ease: "none",
              scrollTrigger: {
                trigger: outer,
                start: "top bottom",
                end: "top 15%",
                scrub: 1,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        mm.add("(max-width: 767px)", () => {
          gsap.fromTo(
            card,
            {
              y: 60,
              scale: 0.94,
              borderRadius: "2.5rem",
              transformOrigin: "50% 0%",
            },
            {
              y: 0,
              scale: 1,
              borderRadius: "0rem",
              ease: "none",
              scrollTrigger: {
                trigger: outer,
                start: "top bottom",
                end: "top 25%",
                scrub: 1,
                invalidateOnRefresh: true,
              },
            }
          );
        });
      }
    }, outerRef);

    return () => {
      marqueeCleanup?.();
      ctx.revert();
    };
  }, []);

  // Mouse-following studio parallax on About portrait
  useEffect(() => {
    const outer = outerRef.current;
    const inner = portraitMouseRef.current;
    if (!outer || !inner) return;

    const ctx = gsap.context(() => {
      const xTo = gsap.quickTo(inner, "x", {
        duration: 0.85,
        ease: "power3.out",
      });
      const yTo = gsap.quickTo(inner, "y", {
        duration: 0.85,
        ease: "power3.out",
      });

      const handleMove = (e: MouseEvent) => {
        const rect = outer.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        xTo(nx * -18);
        yTo(ny * -12);
      };

      const handleLeave = () => {
        xTo(0);
        yTo(0);
      };

      outer.addEventListener("mousemove", handleMove, { passive: true });
      outer.addEventListener("mouseleave", handleLeave);

      return () => {
        outer.removeEventListener("mousemove", handleMove);
        outer.removeEventListener("mouseleave", handleLeave);
      };
    }, outerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        timeZone: "Asia/Jakarta",
      });
      setTime(formatted);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={outerRef}
      data-nav-theme="light"
      className="bg-stone-950 overflow-x-clip"
    >
      <div
        ref={elementRef}
        className="bg-stone-100 relative w-full overflow-hidden will-change-transform"
      >
        <div className="bg-stone-100 relative w-full overflow-hidden">
          <svg
            ref={svgWrapRef}
            width="100%"
            aria-hidden="true"
            className="h-auto z-10 absolute md:mt-0 mt-3 opacity-30 pointer-events-none will-change-transform"
            viewBox="0 0 800 1000"
          >
            <path
              ref={pathRef}
              d="M800 50 Q200 50 600 300 T0 640 "
              stroke="#0c0a09"
              strokeWidth="90"
              strokeLinecap="round"
              fill="transparent"
            />
          </svg>

          <div ref={marqueeWrapRef} id="about" className="w-full overflow-hidden">
            <div
              ref={textCarousel}
              className="flex w-max md:pt-20 pt-10 whitespace-nowrap md:text-[9rem] text-[4rem] leading-none will-change-transform"
            >
              {[0, 1].map((groupIdx) => (
                <div key={groupIdx} className="flex gap-10 pr-10 shrink-0">
                  {MARQUEE_ITEMS.map((item) => (
                    <span key={`${groupIdx}-${item}`} className="flex gap-10">
                      <span>{item}</span>
                      <span>•</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="container mx-auto z-0 relative overflow-hidden w-full mt-5 px-6 md:px-0 group">
            <div
              ref={portraitRef}
              className="relative w-full bg-stone-100 overflow-hidden will-change-transform"
            >
              <div ref={portraitMouseRef} className="will-change-transform">
                <Image
                  alt="Agung sitting"
                  width={2200}
                  height={2500}
                  decoding="async"
                  className="w-full h-auto object-cover"
                  src="/images/Desain tanpa judul (2).png"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto">
          <div className="bg-stone-100 z-10 w-full">
            <div className="flex flex-col gap-6">
              <div className="grid xl:grid-cols-2 md:grid-cols-3 grid-cols-1 gap-10 md:pt-20 pt-10 pb-10 border-b border-stone-300">
                <div
                  className={`xl:text-7xl md:text-6xl text-4xl md:px-0 px-6 col-span-1 ${playFair.className}`}
                >
                  <TextAnimate
                    start="95%"
                    text="Creator & thinker problem solve with gen z ideas."
                  />
                </div>
                <RiseReveal
                  className="flex flex-col md:px-0 px-6 col-span-1 md:col-span-2 xl:col-span-1 gap-3"
                  delay={0.08}
                >
                  <p className="text-stone-500">
                    Not just a Fullstack and Mobile Developer, but someone who
                    thinks deeply, solves problems intentionally, and transforms
                    ideas into scalable digital products and meaningful user
                    experiences. My work spans web and mobile development, UI
                    design, and interactive systems — from concept and interface
                    design to development, optimization, and deployment. I focus
                    on building solutions that actually make sense: web
                    platforms, mobile apps, and interactive interfaces designed
                    to solve real problems, simplify complexity, and create
                    experiences that feel intuitive, useful, and genuinely
                    enjoyable to use.
                  </p>
                  <div className="grid sm:grid-cols-3 grid-cols-1 mt-8 gap-3 border-stone-300">
                    <RiseReveal
                      delay={0.05}
                      className="border-t flex flex-col gap-3 border-stone-300 pt-3"
                    >
                      <span className="text-sm">Structured Thinking</span>
                      <p className="text-sm text-stone-500">
                        Approaching problems with clarity and structure,
                        breaking down complex challenges into logical steps to
                        create solutions that are efficient, scalable, and easy
                        to maintain.
                      </p>
                    </RiseReveal>

                    <RiseReveal
                      delay={0.12}
                      className="border-t flex flex-col gap-3 border-stone-300 pt-3"
                    >
                      <span className="text-sm">
                        Intentional Problem Solving
                      </span>
                      <p className="text-sm text-stone-500">
                        Solving problems with purpose, not just making things
                        work, but understanding why they matter and ensuring
                        each solution is meaningful.
                      </p>
                    </RiseReveal>

                    <RiseReveal
                      delay={0.19}
                      className="border-t flex flex-col gap-3 border-stone-300 pt-3"
                    >
                      <span className="text-sm">User-Centered Mindset</span>
                      <p className="text-sm text-stone-500">
                        Thinking from the users perspective, focusing on
                        simplicity, usability, and clarity to build experiences
                        that feel natural, intuitive, and genuinely helpful.
                      </p>
                    </RiseReveal>
                  </div>
                </RiseReveal>
              </div>
            </div>

            <div className="flex gap-3 sm:gap-5 border-b border-stone-300 justify-around">
              <div className="flex border-r w-full py-6 sm:py-8 px-3 sm:px-0 border-stone-300 text-center flex-col gap-1">
                <span className="text-xs sm:text-sm text-stone-500">Location</span>
                <span className="xl:text-xl sm:text-lg text-base">Cimahi, Indonesia</span>
              </div>
              <div className="flex text-center w-full py-6 sm:py-8 px-3 sm:px-0 flex-col gap-1">
                <span className="text-xs sm:text-sm text-stone-500">Local Time</span>
                <span className="xl:text-xl sm:text-lg text-base tabular-nums">
                  {time || "--:--:--"} WIB
                </span>
              </div>
            </div>

            <div className="flex gap-4 sm:gap-5 py-8 sm:py-10 md:py-12 md:px-0 px-6 justify-around">
              <div className="flex border-r w-full py-4 sm:py-6 pe-3 sm:pe-2 border-stone-300 flex-col gap-1">
                <span className="text-xs sm:text-base text-stone-500">Years of Experience</span>
                <span className="xl:text-9xl md:text-8xl sm:text-7xl text-5xl tabular-nums">
                  <span ref={yearsRef}>0+</span>
                </span>
              </div>
              <div className="flex w-full py-4 sm:py-6 ps-1 sm:ps-0 flex-col gap-1">
                <span className="text-xs sm:text-base text-stone-500">Projects Completed</span>
                <span className="xl:text-9xl md:text-8xl sm:text-7xl text-5xl tabular-nums">
                  <span ref={countRef}>0+</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
