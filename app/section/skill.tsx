"use client";

import {
  Chip,
  Code,
  Devices,
  Mobile,
  Package,
  TableLayout,
} from "@boxicons/react";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import TextAnimate from "../components/textAnimate";
import { BrainCircuit, TrendingUp } from "lucide-react";
import { playFair } from "../lib/font";

const SERVICES = [
  {
    no: "01",
    title: "Fullstack Development",
    desc: "Building scalable web applications from frontend to backend with a focus on performance, structure, and long-term maintainability.",
    icon: <Devices />,
  },
  {
    no: "02",
    title: "Mobile & App Development",
    desc: "Creating mobile applications that are responsive, efficient, and designed to deliver seamless user experiences across devices.",
    icon: <Mobile />,
  },
  {
    no: "03",
    title: "UI & Interaction Design",
    desc: "Designing clean and intuitive interfaces that balance aesthetics and usability to create meaningful user experiences.",
    icon: <TableLayout />,
  },
  {
    no: "04",
    title: "System Architecture",
    desc: "Structuring applications and systems that are scalable, maintainable, and built to handle real-world complexity.",
    icon: <Chip />,
  },
  {
    no: "05",
    title: "Problem Solving",
    desc: "Breaking down complex problems and turning ideas into practical digital solutions that actually work and deliver value.",
    icon: <BrainCircuit />,
  },
  {
    no: "06",
    title: "Product Development",
    desc: "Transforming ideas into complete digital products from concept and design to development and deployment.",
    icon: <Code />,
  },
  {
    no: "07",
    title: "Performance Optimization",
    desc: "Improving application speed, efficiency, and overall user experience through optimized architecture and rendering.",
    icon: <TrendingUp />,
  },
  {
    no: "08",
    title: "Deployment & Delivery",
    desc: "Delivering reliable applications through proper deployment, versioning, and continuous improvement of digital products.",
    icon: <Package />,
  },
];

export default function Skill() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let isDown = false;
    let startX = 0;
    let startScrollLeft = 0;
    let lastX = 0;
    let lastTime = 0;
    let velocity = 0;
    let rafId: number | null = null;

    const updateProgress = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(Math.max(track.scrollLeft / maxScroll, 0), 1));
    };

    const stopMomentum = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const startMomentum = () => {
      const step = () => {
        if (Math.abs(velocity) < 0.35) {
          stopMomentum();
          return;
        }
        track.scrollLeft -= velocity;
        velocity *= 0.92;
        updateProgress();
        rafId = requestAnimationFrame(step);
      };
      stopMomentum();
      rafId = requestAnimationFrame(step);
    };

    const handleMouseDown = (e: MouseEvent) => {
      stopMomentum();
      isDown = true;
      startX = e.pageX - track.offsetLeft;
      startScrollLeft = track.scrollLeft;
      lastX = e.pageX;
      lastTime = performance.now();
      velocity = 0;
    };

    const handleEnd = () => {
      if (!isDown) return;
      isDown = false;
      if (Math.abs(velocity) > 0.6) {
        startMomentum();
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDown) return;
      e.preventDefault();

      const now = performance.now();
      const dt = Math.max(now - lastTime, 1);
      const dx = e.pageX - lastX;
      velocity = (dx / dt) * 16 * 1.1;

      lastX = e.pageX;
      lastTime = now;

      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.35;
      track.scrollLeft = startScrollLeft - walk;
      updateProgress();
    };

    updateProgress();
    track.addEventListener("scroll", updateProgress, { passive: true });
    track.addEventListener("mousedown", handleMouseDown);
    track.addEventListener("mouseleave", handleEnd);
    window.addEventListener("mouseup", handleEnd);
    track.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", updateProgress);

    return () => {
      stopMomentum();
      track.removeEventListener("scroll", updateProgress);
      track.removeEventListener("mousedown", handleMouseDown);
      track.removeEventListener("mouseleave", handleEnd);
      window.removeEventListener("mouseup", handleEnd);
      track.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <section
      data-nav-theme="light"
      className="py-12 md:py-16 2xl:container mx-auto overflow-hidden bg-stone-100"
    >
      <div className="container mx-auto">
        <div
          className={`xl:text-5xl md:px-0 px-6 lg:text-4xl text-3xl xl:w-250 text-wrap lg:w-210 md:w-180 ${playFair.className}`}
        >
          <TextAnimate text="Transforming ideas into exceptional digital experiences through expertise and innovation" />
        </div>
      </div>

      <div
        ref={trackRef}
        data-cursor-text="Drag here"
        className="hover-target flex overflow-x-auto w-full mt-12 md:mt-14 border border-stone-300 items-stretch no-scrollbar snap-x snap-mandatory md:snap-none md:cursor-none! select-none"
      >
        {SERVICES.map((item, i) => (
          <motion.div
            key={item.no}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.55,
              delay: Math.min(i * 0.05, 0.35),
              ease: "easeOut",
            }}
            whileHover={{ y: -4 }}
            className="group shrink-0 snap-start flex flex-col hover:bg-stone-200 transition-colors duration-300 p-7 sm:p-8 md:p-10 w-[82vw] max-w-[330px] md:max-w-none md:w-120 border-stone-300 border-e"
          >
            <div className="flex justify-between items-start">
              <span className="rounded-full w-11 h-11 md:w-12 md:h-12 bg-stone-200 group-hover:bg-stone-950 group-hover:text-white flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                {item.icon}
              </span>
              <span className="text-xs font-mono text-stone-500">{item.no}</span>
            </div>

            <div className="mt-10 md:mt-16 pb-5 md:pb-6 mb-5 md:mb-6 border-b border-stone-300">
              <span className="xl:text-3xl text-2xl">{item.title}</span>
            </div>

            <span className="text-sm md:text-base text-stone-500">{item.desc}</span>
          </motion.div>
        ))}
      </div>

      {/* Scroll Progress Indicator */}
      <div className="container mx-auto px-6 md:px-0 mt-4">
        <div className="h-[2px] w-full bg-stone-300/70 overflow-hidden rounded-full">
          <motion.div
            animate={{ scaleX: Math.max(progress, 0.08) }}
            transition={{ duration: 0.12, ease: "easeOut" }}
            className="h-full w-full bg-stone-950 origin-left"
          />
        </div>
      </div>
    </section>
  );
}
