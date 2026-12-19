"use client";

import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import TextAnimate from "../components/textAnimate";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { playFair } from "../lib/font";

const MARQUEE_ITEMS = [
  "FULLSTACK DEVELOPER",
  "AI ENGINEER",
  "GRAPHIC DESIGNER",
];

export default function About() {
  const [time, setTime] = useState("");
  const outerRef = useRef<HTMLElement>(null);
  const elementRef = useRef<HTMLDivElement>(null);
  const textCarousel = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const card = elementRef.current;
      const path = pathRef.current;
      const carousel = textCarousel.current;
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
            },
          });
        }
      }

      if (countEl) {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: 30,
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

      if (carousel) {
        const marqueeTween = gsap.to(carousel, {
          xPercent: -50,
          duration: 22,
          ease: "none",
          repeat: -1,
        });

        let resetTimer: ReturnType<typeof setTimeout> | null = null;

        ScrollTrigger.create({
          trigger: outer,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const velocity = Math.min(Math.abs(self.getVelocity()) / 500, 4);
            const direction = self.direction === -1 ? -1 : 1;
            gsap.to(marqueeTween, {
              timeScale: direction * (1 + velocity),
              duration: 0.2,
              overwrite: "auto",
            });
            if (resetTimer) clearTimeout(resetTimer);
            resetTimer = setTimeout(() => {
              gsap.to(marqueeTween, {
                timeScale: direction,
                duration: 0.6,
                ease: "power2.out",
                overwrite: "auto",
              });
            }, 150);
          },
        });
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
            },
          }
        );
      }

      if (card) {
        const mm = gsap.matchMedia();

        mm.add("(min-width: 768px)", () => {
          gsap.fromTo(
            card,
            { y: 120, scale: 0.9, borderRadius: "4rem" },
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
              },
            }
          );
        });

        mm.add("(max-width: 767px)", () => {
          gsap.fromTo(
            card,
            { y: 60, scale: 0.94, borderRadius: "2.5rem" },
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
              },
            }
          );
        });
      }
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
            width="100%"
            aria-hidden="true"
            className="h-auto z-10 absolute md:mt-0 mt-3 opacity-30 pointer-events-none"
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

          <div id="about" className="w-full overflow-hidden">
            <div
              ref={textCarousel}
              className="flex w-max md:pt-20 pt-10 whitespace-nowrap md:text-[9rem] text-[4rem] will-change-transform"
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

          <div className="container mx-auto z-0 relative overflow-hidden w-full mt-5 group">
            <div
              ref={portraitRef}
              className="relative w-full bg-stone-100 overflow-hidden will-change-transform"
            >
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
                <div className="flex flex-col md:px-0 px-6 xl:col-span-1 col-span-2 gap-3">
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
                    <div className="border-t flex flex-col gap-3 border-stone-300 pt-3">
                      <span className="text-sm">Structured Thinking</span>
                      <p className="text-sm text-stone-500">
                        Approaching problems with clarity and structure,
                        breaking down complex challenges into logical steps to
                        create solutions that are efficient, scalable, and easy
                        to maintain.
                      </p>
                    </div>

                    <div className="border-t flex flex-col gap-3 border-stone-300 pt-3">
                      <span className="text-sm">
                        Intentional Problem Solving
                      </span>
                      <p className="text-sm text-stone-500">
                        Solving problems with purpose, not just making things
                        work, but understanding why they matter and ensuring
                        each solution is meaningful.
                      </p>
                    </div>

                    <div className="border-t flex flex-col gap-3 border-stone-300 pt-3">
                      <span className="text-sm">User-Centered Mindset</span>
                      <p className="text-sm text-stone-500">
                        Thinking from the users perspective, focusing on
                        simplicity, usability, and clarity to build experiences
                        that feel natural, intuitive, and genuinely helpful.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-5 border-b border-stone-300 justify-around">
              <div className="flex border-r w-full py-8 border-stone-300 text-center flex-col gap-1">
                <span className="text-sm text-stone-500">Location</span>
                <span className="xl:text-xl text-lg">Indonesia</span>
              </div>
              <div className="flex text-center w-full py-8 flex-col gap-1">
                <span className="text-sm text-stone-500">Local Time</span>
                <span className="xl:text-xl text-lg tabular-nums">
                  {time || "--:--:--"} WIB
                </span>
              </div>
            </div>

            <div className="flex gap-5 py-10 md:px-0 px-6 justify-around">
              <div className="flex border-r w-full py-6 pe-2 border-stone-300 flex-col gap-1">
                <span className="text-stone-500">Years of Experience</span>
                <span className="xl:text-9xl md:text-8xl text-7xl">3+</span>
              </div>
              <div className="flex w-full py-6 flex-col gap-1">
                <span className="text-stone-500">Projects Completed</span>
                <span className="xl:text-9xl md:text-8xl text-7xl tabular-nums">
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
