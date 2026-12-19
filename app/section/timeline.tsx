"use client";

import { useEffect, useRef } from "react";
import TextAnimate from "../components/textAnimate";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { playFair } from "../lib/font";

const TIMELINE_DATA = [
  {
    year: "2021 - 2024",
    title: "SMK Wiraswasta Cimahi",
    subtitle: "Software Engineering Student",
    desc: "Built a strong foundation in software engineering through hands-on projects and collaborative development, covering backend, frontend, and mobile technologies.",
  },
  {
    year: "2021",
    title: "National Student Competitions",
    subtitle: "Graphic Design Competition (City Level)",
    desc: "Achieved 3rd place by designing a creative product packaging concept for a donut brand, focusing on visual appeal and branding.",
  },
  {
    year: "2022",
    title: "National Student Competitions",
    subtitle: "Web Technologies Competition (City Level)",
    desc: "Developed an informative website focused on vaccination and COVID-19 awareness, emphasizing usability and clear information delivery.",
  },
  {
    year: "2023",
    title: "PT ForIT Asta Solusindo",
    subtitle: "Web Developer Intern",
    desc: "Contributed to building an online marketplace using Django (Python), while improving skills in teamwork, communication, and data-driven development.",
  },
  {
    year: "2023 - 2024",
    title: "Freelance Projects",
    subtitle: "Web Development & Design",
    desc: "Delivered client projects in website development, copywriting, and graphic design, focusing on practical solutions and user-focused outcomes.",
  },
  {
    year: "2023 - 2024",
    title: "School & Class Social Media",
    subtitle: "Content & Design Manager",
    desc: "Managed and designed content for school and class social media, including post creation, visual design, and scheduling for various events.",
  },
  {
    year: "2024 - 2026",
    title: "PT Indiga Nusa Digitama",
    subtitle: "Fullstack Developer & Client Trainer",
    desc: "Working as IT Support and Client Trainer, providing technical solutions and conducting training sessions to ensure clients effectively use company software systems.",
  },
];

export default function Timeline() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const section = sectionRef.current;
    if (!wrapper || !section) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const dots = gsap.utils.toArray<HTMLElement>(".timeline-dot");
      const items = gsap.utils.toArray<HTMLElement>(".timeline-item");

      items.forEach((item) => {
        const parts = item.querySelectorAll<HTMLElement>(".timelineUp");
        if (!parts.length) return;

        gsap.fromTo(
          parts,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: section,
              start: "top 20%",
              end: "bottom 70%",
              scrub: 1,
            },
          }
        );
      }

      dots.forEach((dot) => {
        gsap.to(dot, {
          backgroundColor: "#f59e0b",
          boxShadow: "0 0 12px #f59e0b",
          borderColor: "#f59e0b",
          ease: "power2.out",
          scrollTrigger: {
            trigger: dot,
            start: "bottom 78%",
            toggleActions: "play none none reverse",
          },
        });
      });

      const backdrop = backdropRef.current;
      if (backdrop) {
        gsap.set(backdrop, { opacity: 0 });

        const setBackdrop = (opacity: number) => {
          gsap.to(backdrop, {
            opacity,
            duration: 0.45,
            ease: "power2.out",
            overwrite: "auto",
          });
        };

        ScrollTrigger.create({
          trigger: section,
          start: "top 60%",
          end: "bottom 55%",
          onEnter: () => setBackdrop(1),
          onLeave: () => setBackdrop(0),
          onEnterBack: () => setBackdrop(1),
          onLeaveBack: () => setBackdrop(0),
        });
      }

      if (textRef.current) {
        gsap.fromTo(
          textRef.current,
          { color: "#000000" },
          {
            color: "#ffffff",
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 60%",
              end: "top 30%",
              scrub: 1,
            },
          }
        );
      }
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapperRef} data-nav-theme="dark">
      <div
        ref={sectionRef}
        id="exp"
        className="pt-30 pb-36 container mx-auto px-4 relative z-20"
      >
        <div className="flex justify-center">
          <div
            ref={textRef}
            className={`xl:text-5xl lg:text-4xl text-3xl xl:max-w-3xl max-w-2xl text-center ${playFair.className}`}
          >
            <TextAnimate text="Explore my journey and the technologies that define my craft." />
          </div>
        </div>

        <div className="relative mt-18">
          <div className="absolute left-4 md:left-1/2 top-0 h-full w-0.5 bg-stone-800 -translate-x-1/2" />
          <div
            ref={lineRef}
            className="absolute left-4 md:left-1/2 top-0 h-full w-1 bg-amber-500 -translate-x-1/2 origin-top will-change-transform shadow-[0_0_12px_#fbbf24]"
          />
          <div className="space-y-44 pt-44">
            {TIMELINE_DATA.map((item, i) => {
              const isLeft = i % 2 === 0;

              return (
                <div
                  key={i}
                  className={`timeline-item relative flex items-start md:items-center ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="timeline-dot absolute left-4 md:left-1/2 w-3 h-3 bg-stone-900 border border-stone-800 rounded-full -translate-x-1/2 z-10" />

                  <div className="ml-10 md:ml-0 md:w-1/2 px-4">
                    <div
                      className={`p-5 flex flex-col text-white gap-3 text-start ${
                        isLeft ? "md:text-end" : "md:text-start"
                      }`}
                    >
                      <p className="timelineUp text-stone-400 font-mono text-sm">
                        {item.year}
                      </p>
                      <span className="timelineUp xl:text-5xl text-4xl">
                        {item.title}
                      </span>
                      <span className="timelineUp xl:text-2xl text-xl text-stone-400">
                        {item.subtitle}
                      </span>
                      <p className="timelineUp text-stone-400">{item.desc}</p>
                    </div>
                  </div>

                  <div className="hidden md:block md:w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div
        ref={backdropRef}
        aria-hidden="true"
        className="fixed inset-0 bg-stone-950 z-10 pointer-events-none"
      />
    </div>
  );
}
