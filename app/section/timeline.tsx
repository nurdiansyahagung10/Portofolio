"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import TextAnimate from "../components/textAnimate";
import RiseReveal from "../components/riseReveal";
import { playFair } from "../lib/font";
import { smoothScrollTo } from "../lib/smoothScroll";

type TimelineEntry = {
  id: string;
  year: string;
  category: string;
  title: string;
  role: string;
  focus: string[];
  desc: string;
  cover: string;
};

type MasonryPin = {
  id: string;
  milestoneIndex: number;
  src: string;
  caption: string;
  aspect: string;
};

const TIMELINE_DATA: TimelineEntry[] = [
  {
    id: "polban",
    year: "2024 — Present",
    category: "Higher Education",
    title: "Politeknik Negeri Bandung",
    role: "D3 English Department (Bahasa Inggris)",
    focus: ["English Communication", "Technical Writing", "Cross-Cultural Fluency"],
    desc: "Currently pursuing an Associate Degree (D3) in English at Politeknik Negeri Bandung (POLBAN), strengthening professional communication, documentation, and global collaboration alongside software engineering.",
    cover: "/images/timeline/1.png",
  },
  {
    id: "indiga",
    year: "2024 — 2026",
    category: "Full-Time Role",
    title: "PT Indiga Nusa Digitama",
    role: "Full-Stack Developer · TokowebID",
    focus: ["Web & Android", "System Automation", "Client Relations"],
    desc: "Built and maintained web and Android apps, implemented workflow automation, and led client IT support and technical onboarding.",
    cover: "/images/timeline/2.png",
  },
  {
    id: "freelance",
    year: "2022 — Present",
    category: "Independent",
    title: "Freelance Projects",
    role: "Web Developer & Visual Designer",
    focus: ["Laravel & Next.js", "UI/UX Design", "Copywriting"],
    desc: "Delivered end-to-end client websites, interactive dashboards, and brand visuals focused on practical, user-first outcomes.",
    cover: "/images/timeline/3.png",
  },
  {
    id: "media-team",
    year: "2023 — 2024",
    category: "Creative Lead",
    title: "School & Class Media",
    role: "Content & Design Manager",
    focus: ["Visual Identity", "Social Media", "Campaign Design"],
    desc: "Directed visual identity, event posters, and content scheduling for school and class digital channels.",
    cover: "/images/timeline/4.png",
  },
  {
    id: "forit",
    year: "2023",
    category: "Internship",
    title: "PT ForIT Asta Solusindo",
    role: "Web Developer Intern · sekolahan.id",
    focus: ["Python", "Django", "Marketplace Systems"],
    desc: "Contributed to building an online marketplace using Django while strengthening collaborative, data-driven development workflows.",
    cover: "/images/timeline/5.png",
  },
  {
    id: "web-comp",
    year: "2023",
    category: "LKS City Level",
    title: "LKS Web Technologies",
    role: "Competition Finalist",
    focus: ["Web Accessibility", "Public Portal", "Frontend"],
    desc: "Built an informative public portal focused on vaccination and COVID-19 awareness with clear information hierarchy.",
    cover: "/images/timeline/6.png",
  },
  {
    id: "design-comp",
    year: "2022",
    category: "3rd Place Award",
    title: "LKS Graphic Design",
    role: "3rd Place Winner (City Level)",
    focus: ["Packaging Design", "Brand Identity", "Illustration"],
    desc: "Awarded 3rd place at the Cimahi city-level Graphic Design competition with an original donut brand packaging concept.",
    cover: "/images/timeline/WhatsApp Image 2026-12-19 at 8.39.48 PM.jpeg",
  },
  {
    id: "smk",
    year: "2021 — 2024",
    category: "Education",
    title: "SMK Wiraswasta Cimahi",
    role: "Software Engineering (RPL)",
    focus: ["Fullstack Foundations", "Databases", "Avg Score 87.66"],
    desc: "Built a strong engineering foundation through hands-on backend, frontend, and mobile software projects.",
    cover: "/images/timeline/WhatsApp Image 2026-12-19 at 8.51.01 PM.jpeg",
  },
];

// Three-column Pinterest-style masonry pins using all 14 photos from public/images/timeline
const MASONRY_COL_1: MasonryPin[] = [
  {
    id: "c1-0",
    milestoneIndex: 0,
    src: "/images/timeline/1.png",
    caption: "Timeline 01",
    aspect: "aspect-[4/5]",
  },
  {
    id: "c1-1",
    milestoneIndex: 1,
    src: "/images/timeline/WhatsApp Image 2026-12-19 at 8.39.48 PM.jpeg",
    caption: "Timeline 02",
    aspect: "aspect-[3/4]",
  },
  {
    id: "c1-2",
    milestoneIndex: 2,
    src: "/images/timeline/4.png",
    caption: "Timeline 03",
    aspect: "aspect-square",
  },
  {
    id: "c1-3",
    milestoneIndex: 4,
    src: "/images/timeline/WhatsApp Image 2026-12-19 at 9.00.45 PM.jpeg",
    caption: "Timeline 04",
    aspect: "aspect-[4/5]",
  },
  {
    id: "c1-4",
    milestoneIndex: 6,
    src: "/images/timeline/WhatsApp Image 2026-12-19 at 9.01.26 PM.jpeg",
    caption: "Timeline 05",
    aspect: "aspect-[4/3]",
  },
];

const MASONRY_COL_2: MasonryPin[] = [
  {
    id: "c2-1",
    milestoneIndex: 1,
    src: "/images/timeline/2.png",
    caption: "Timeline 06",
    aspect: "aspect-[4/5]",
  },
  {
    id: "c2-2",
    milestoneIndex: 3,
    src: "/images/timeline/WhatsApp Image 2026-12-19 at 8.51.01 PM.jpeg",
    caption: "Timeline 07",
    aspect: "aspect-[3/4]",
  },
  {
    id: "c2-3",
    milestoneIndex: 5,
    src: "/images/timeline/5.png",
    caption: "Timeline 08",
    aspect: "aspect-square",
  },
  {
    id: "c2-4",
    milestoneIndex: 7,
    src: "/images/timeline/WhatsApp Image 2026-12-19 at 9.00.53 PM.jpeg",
    caption: "Timeline 09",
    aspect: "aspect-[3/4]",
  },
  {
    id: "c2-5",
    milestoneIndex: 0,
    src: "/images/timeline/WhatsApp Image 2026-12-19 at 9.01.27 PM.jpeg",
    caption: "Timeline 10",
    aspect: "aspect-[4/3]",
  },
];

const MASONRY_COL_3: MasonryPin[] = [
  {
    id: "c3-0",
    milestoneIndex: 2,
    src: "/images/timeline/3.png",
    caption: "Timeline 11",
    aspect: "aspect-[3/4]",
  },
  {
    id: "c3-1",
    milestoneIndex: 4,
    src: "/images/timeline/WhatsApp Image 2026-12-19 at 8.52.16 PM.jpeg",
    caption: "Timeline 12",
    aspect: "aspect-square",
  },
  {
    id: "c3-2",
    milestoneIndex: 6,
    src: "/images/timeline/6.png",
    caption: "Timeline 13",
    aspect: "aspect-[3/4]",
  },
  {
    id: "c3-3",
    milestoneIndex: 7,
    src: "/images/timeline/WhatsApp Image 2026-12-19 at 9.00.59 PM.jpeg",
    caption: "Timeline 14",
    aspect: "aspect-[4/5]",
  },
];

const formatIndex = (n: number) => String(n + 1).padStart(2, "0");
const TOTAL_STR = String(TIMELINE_DATA.length).padStart(2, "0");

export default function Timeline() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);
  const col3Ref = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedPin, setSelectedPin] = useState<MasonryPin | null>(null);

  const active = TIMELINE_DATA[activeIndex];
  // Lock background scroll (Lenis + native) + ESC close when lightbox is open
  useEffect(() => {
    if (!selectedPin) return;
    window.lenis?.stop();
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedPin(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.lenis?.start();
      window.removeEventListener("keydown", handleKey);
    };
  }, [selectedPin]);

  // Scroll-driven active milestone + Pinterest masonry dual-column parallax scroll
  useEffect(() => {
    const runway = runwayRef.current;
    if (!runway) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const lastIdx = TIMELINE_DATA.length - 1;
        const syncIndex = (progress: number) => {
          const idx = Math.min(
            lastIdx,
            Math.max(0, Math.round(progress * lastIdx))
          );
          setActiveIndex((prev) => (prev === idx ? prev : idx));
        };

        ScrollTrigger.create({
          trigger: runway,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => syncIndex(self.progress),
          onRefresh: (self) => syncIndex(self.progress),
        });

        if (col1Ref.current) {
          gsap.fromTo(
            col1Ref.current,
            { yPercent: -6 },
            {
              yPercent: -38,
              ease: "none",
              scrollTrigger: {
                trigger: runway,
                start: "top top",
                end: "bottom bottom",
                scrub: 1,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        if (col2Ref.current) {
          gsap.fromTo(
            col2Ref.current,
            { yPercent: -14 },
            {
              yPercent: -54,
              ease: "none",
              scrollTrigger: {
                trigger: runway,
                start: "top top",
                end: "bottom bottom",
                scrub: 1,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        if (col3Ref.current) {
          gsap.fromTo(
            col3Ref.current,
            { yPercent: -4 },
            {
              yPercent: -46,
              ease: "none",
              scrollTrigger: {
                trigger: runway,
                start: "top top",
                end: "bottom bottom",
                scrub: 1,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      });
    }, runwayRef);

    return () => ctx.revert();
  }, []);

  const jumpToIndex = useCallback((index: number) => {
    setActiveIndex(index);
    const runway = runwayRef.current;
    if (!runway) return;

    const rect = runway.getBoundingClientRect();
    const runwayTop = window.scrollY + rect.top;
    const scrollable = Math.max(runway.offsetHeight - window.innerHeight, 1);
    const targetProgress = index / Math.max(TIMELINE_DATA.length - 1, 1);
    const targetY = runwayTop + scrollable * targetProgress;

    smoothScrollTo(targetY, { duration: 1.15 });
  }, []);

  const renderPin = (pin: MasonryPin, keyPrefix = "") => {
    const isHighlighted = pin.milestoneIndex === activeIndex;

    return (
      <button
        key={`${keyPrefix}${pin.id}`}
        type="button"
        aria-label={pin.caption}
        onClick={() => setSelectedPin(pin)}
        className={`group hover-target relative w-full ${pin.aspect} overflow-hidden rounded-xl bg-stone-900 text-left transition-all duration-500 md:cursor-none ${
          isHighlighted
            ? "opacity-100"
            : "opacity-75 hover:opacity-100"
        }`}
      >
        <Image
          src={pin.src}
          alt={pin.caption}
          fill
          unoptimized
          sizes="260px"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </button>
    );
  };

  return (
    <section
      id="exp"
      data-nav-theme="dark"
      className="relative z-20 mt-8 md:mt-12 pb-16 md:pb-24 bg-stone-950 text-stone-100"
    >
      {/* Clean Header matching Stack / Project / GitHub */}
      <div className="container mx-auto md:px-0 px-6 pt-16 md:pt-20 pb-10 md:pb-12 border-b border-stone-800">
        <div className="grid md:flex lg:grid-cols-2 justify-between gap-6 md:gap-10 items-end">
          <div className="flex flex-col gap-2">
            <span className="text-sm text-stone-400">Experience / journey</span>
            <div
              className={`xl:text-7xl lg:text-6xl md:text-5xl text-4xl md:max-w-full max-w-xl ${playFair.className}`}
            >
              <TextAnimate text="Explore my journey and the craft behind it." />
            </div>
          </div>
          <RiseReveal className="lg:w-150" delay={0.08}>
            <p className="text-stone-400 md:text-base text-sm">
              Every role, competition, and client project that shaped how I
              design, architect, and ship reliable digital products.
            </p>
          </RiseReveal>
        </div>
      </div>

      {/* Desktop 3-Column Sticky Showcase + Borderless Pinterest Masonry Feed */}
      <div ref={runwayRef} className="hidden lg:block relative h-[800vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center">
          <div className="container mx-auto md:px-0 px-6 h-full grid grid-cols-12 gap-8 items-center">
            {/* LEFT COLUMN: Clean Swiss Metadata + Giant Counter */}
            <div className="col-span-3 h-[74vh] flex flex-col justify-between py-4">
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-stone-500">
                Milestone Detail
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="flex flex-col gap-6 text-xs"
                >
                  <div className="flex flex-col gap-1.5">
                    <span className="text-stone-500 font-mono uppercase tracking-wider text-[10px]">
                      Role
                    </span>
                    <span className="text-stone-100 font-normal text-sm leading-snug">
                      {active.role}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-stone-500 font-mono uppercase tracking-wider text-[10px]">
                      Period
                    </span>
                    <span className="text-amber-400 font-mono text-sm">
                      {active.year}
                    </span>
                  </div>

                  <div className="flex flex-col gap-2 pt-4 border-t border-stone-800">
                    <span className="text-stone-500 font-mono uppercase tracking-wider text-[10px]">
                      Focus
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {active.focus.map((item) => (
                        <span
                          key={item}
                          className="border-b border-stone-700 pb-0.5 text-[11px] uppercase tracking-wide text-stone-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/timeline/${active.id}`}
                      data-cursor-text="Read ↗"
                      className="group hover-target hover-blob inline-flex items-center gap-2 border-b border-stone-700 hover:border-amber-400 pb-1 text-xs font-mono uppercase tracking-[0.14em] text-stone-200 hover:text-amber-400 transition-colors md:cursor-none"
                    >
                      <span>View Milestone Detail</span>
                      <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                        →
                      </span>
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Giant Minimal Counter */}
              <div className="flex items-start gap-2 select-none">
                <div className="relative h-24 xl:h-28 overflow-hidden flex items-start">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={activeIndex}
                      initial={{ y: 40, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -40, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="text-7xl xl:text-[6.5rem] font-light tracking-[-0.05em] leading-none tabular-nums text-stone-100"
                    >
                      {formatIndex(activeIndex)}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="text-xs font-mono text-stone-500 mt-2">
                  /{TOTAL_STR}
                </span>
              </div>
            </div>

            {/* CENTER COLUMN: Wider 3-Column Scrolling Pinterest Masonry with Independent Parallax */}
            <div className="col-span-6 relative h-screen overflow-hidden">
              {/* Top Deep Eased Optical Shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-56"
                style={{
                  background:
                    "linear-gradient(to bottom, #0c0a09 0%, #0c0a09 22%, rgba(12,10,9,0.96) 34%, rgba(12,10,9,0.85) 48%, rgba(12,10,9,0.64) 62%, rgba(12,10,9,0.38) 76%, rgba(12,10,9,0.15) 89%, rgba(12,10,9,0) 100%)",
                }}
              />

              {/* 3-Column Endless Independent Parallax Masonry (zero top/bottom gaps) */}
              <div className="grid grid-cols-3 gap-3">
                <div
                  ref={col1Ref}
                  className="flex flex-col gap-3 will-change-transform"
                >
                  {MASONRY_COL_1.map((pin) => renderPin(pin, "a-"))}
                  {MASONRY_COL_1.map((pin) => renderPin(pin, "b-"))}
                </div>

                <div
                  ref={col2Ref}
                  className="flex flex-col gap-3 will-change-transform"
                >
                  {MASONRY_COL_2.map((pin) => renderPin(pin, "a-"))}
                  {MASONRY_COL_2.map((pin) => renderPin(pin, "b-"))}
                </div>

                <div
                  ref={col3Ref}
                  className="flex flex-col gap-3 will-change-transform"
                >
                  {MASONRY_COL_3.map((pin) => renderPin(pin, "a-"))}
                  {MASONRY_COL_3.map((pin) => renderPin(pin, "b-"))}
                </div>
              </div>

              {/* Bottom Deep Eased Optical Shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-56"
                style={{
                  background:
                    "linear-gradient(to top, #0c0a09 0%, #0c0a09 22%, rgba(12,10,9,0.96) 34%, rgba(12,10,9,0.85) 48%, rgba(12,10,9,0.64) 62%, rgba(12,10,9,0.38) 76%, rgba(12,10,9,0.15) 89%, rgba(12,10,9,0) 100%)",
                }}
              />
            </div>

            {/* RIGHT COLUMN: Clean Vertical Milestone Wheel */}
            <div className="col-span-3 relative h-[74vh] flex items-center justify-center overflow-hidden">
              <div className="relative w-full h-full flex items-center justify-center">
                <motion.div
                  animate={{ y: -activeIndex * 164 }}
                  transition={{
                    type: "spring",
                    stiffness: 220,
                    damping: 28,
                    mass: 0.8,
                  }}
                  className="absolute top-1/2 -mt-[82px] w-full flex flex-col items-center"
                >
                  {TIMELINE_DATA.map((item, idx) => {
                    const distance = Math.abs(idx - activeIndex);
                    const isCurrent = distance === 0;
                    const opacity =
                      distance === 0 ? 1 : distance === 1 ? 0.32 : 0.1;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => jumpToIndex(idx)}
                        style={{ opacity }}
                        className="hover-target h-[164px] w-full max-w-xs px-4 flex flex-col items-center justify-center text-center transition-opacity duration-300 md:cursor-none"
                      >
                        <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-stone-400">
                          {item.category}
                        </span>
                        <span
                          className={`mt-1 text-xl xl:text-2xl tracking-tight transition-colors ${playFair.className} ${
                            isCurrent ? "text-stone-100" : "text-stone-400"
                          }`}
                        >
                          {item.title}
                        </span>
                        <span className="my-2 h-px w-4 bg-stone-700" />
                        <p className="text-xs leading-relaxed text-stone-400 line-clamp-2">
                          {item.desc}
                        </p>
                      </button>
                    );
                  })}
                </motion.div>
              </div>

              {/* Minimal Vertical Progress Indicator */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5">
                {TIMELINE_DATA.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Jump to ${item.title}`}
                    onClick={() => jumpToIndex(idx)}
                    className={`w-1 rounded-full transition-all duration-300 md:cursor-none ${
                      idx === activeIndex
                        ? "h-6 bg-amber-500"
                        : "h-1.5 bg-stone-700 hover:bg-stone-500"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Clean Masonry Cards */}
      <div className="lg:hidden px-6 py-12 space-y-10">
        {TIMELINE_DATA.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="border-b border-stone-800 pb-8 space-y-4"
          >
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-light font-mono text-stone-100">
                {formatIndex(idx)}
                <span className="text-xs text-stone-500">/{TOTAL_STR}</span>
              </span>
              <span className="text-xs font-mono text-amber-400">
                {item.year}
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                setSelectedPin({
                  id: `m-${item.id}`,
                  milestoneIndex: idx,
                  src: item.cover,
                  caption: item.title,
                  aspect: "aspect-[16/10]",
                })
              }
              className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl bg-stone-900"
            >
              <Image
                src={item.cover}
                alt={item.title}
                fill
                unoptimized
                sizes="100vw"
                className="object-cover object-top"
              />
            </button>

            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-stone-500">
                {item.category}
              </span>
              <h3
                className={`text-2xl text-stone-100 mt-0.5 ${playFair.className}`}
              >
                {item.title}
              </h3>
              <p className="text-sm text-stone-400 mt-1">{item.role}</p>
              <p className="text-sm text-stone-500 mt-2 leading-relaxed">
                {item.desc}
              </p>
              <Link
                href={`/timeline/${item.id}`}
                className="mt-4 inline-flex items-center gap-1.5 border-b border-stone-700 pb-0.5 text-xs font-mono uppercase tracking-[0.14em] text-stone-200 hover:border-amber-400 hover:text-amber-400 transition-colors"
              >
                <span>Read full milestone</span>
                <span>→</span>
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Pure Image Lightbox Modal when clicking any Image Bank Pin */}
      <AnimatePresence>
        {selectedPin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setSelectedPin(null)}
            data-lenis-prevent
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 md:p-8 overscroll-contain"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 22 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-stone-900 shadow-2xl will-change-transform"
            >
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setSelectedPin(null)}
                className="hover-target hover-blob absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-stone-950/75 border border-stone-700/80 text-stone-200 hover:bg-stone-100 hover:text-stone-950 transition-colors md:cursor-none"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-stone-900">
                <Image
                  src={selectedPin.src}
                  alt={selectedPin.caption}
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-contain bg-stone-950"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
