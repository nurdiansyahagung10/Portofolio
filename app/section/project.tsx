"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import TextAnimate from "../components/textAnimate";
import RiseReveal from "../components/riseReveal";
import { playFair } from "../lib/font";
import { PROJECT_DETAILS } from "../data/details";

const SELECTED_SLUGS = [
  "pixzart-webgl-studio",
  "focom-ml-ecommerce",
  "drone-telemetry-safe-zone",
  "verifiable-class-ledger",
  "wedding-rsvp",
];

const SELECTED_PROJECTS = SELECTED_SLUGS.map((slug) =>
  PROJECT_DETAILS.find((p) => p.slug === slug)
).filter((p): p is (typeof PROJECT_DETAILS)[number] => Boolean(p));

export default function Project() {
  const modalRef = useRef<HTMLDivElement>(null);
  const [modalState, setModalState] = useState<{
    active: boolean;
    index: number;
  }>({ active: false, index: 0 });

  // Cursor-following floating preview modal
  useEffect(() => {
    const modal = modalRef.current;
    if (!modal) return;

    const ctx = gsap.context(() => {
      const moveModalX = gsap.quickTo(modal, "left", {
        duration: 0.65,
        ease: "power3.out",
      });
      const moveModalY = gsap.quickTo(modal, "top", {
        duration: 0.65,
        ease: "power3.out",
      });

      const handleMouseMove = (e: MouseEvent) => {
        moveModalX(e.clientX);
        moveModalY(e.clientY);
      };

      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      return () => window.removeEventListener("mousemove", handleMouseMove);
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      data-nav-theme="light"
      className="py-12 md:py-16 container mx-auto relative"
    >
      <div className="grid md:flex lg:grid-cols-2 md:px-0 px-6 justify-between gap-6 md:gap-10 items-end">
        <div className="flex flex-col gap-2">
          <span className="text-sm text-stone-500">Selected / projects</span>
          <div
            className={`xl:text-7xl lg:text-6xl md:text-5xl text-4xl md:max-w-full max-w-xl ${playFair.className}`}
          >
            <TextAnimate text="Projects built with purpose and clarity." />
          </div>
        </div>

        <RiseReveal className="xl:w-150 flex flex-col items-start gap-4" delay={0.08}>
          <p className="text-stone-500 md:text-base text-sm">
            A collection of projects where ideas are turned into functional
            digital products, combining thoughtful problem solving, clean
            design, and scalable development to create meaningful user
            experiences.
          </p>
          <Link
            href="/projects"
            className="group hover-target hover-blob inline-flex items-center gap-2 text-sm text-stone-500 hover:text-stone-950 border-b border-stone-400 hover:border-stone-950 pb-0.5 transition-colors md:cursor-none"
          >
            <span>View all projects</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </RiseReveal>
      </div>

      {/* Clean Editorial Interactive List */}
      <div
        className="mt-12 md:mt-14 border-y border-stone-300"
        onMouseLeave={() => setModalState((prev) => ({ ...prev, active: false }))}
      >
        {SELECTED_PROJECTS.map((project, index) => {
          const isHovered = modalState.active && modalState.index === index;
          const isDimmed = modalState.active && modalState.index !== index;

          return (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: index * 0.06,
                ease: "easeOut",
              }}
              className={index > 0 ? "border-t border-stone-300" : ""}
            >
              <Link
                href={`/projects/${project.slug}`}
                onMouseEnter={() => setModalState({ active: true, index })}
                data-cursor-text="View ↗"
                className={`group hover-target block w-full px-5 sm:px-6 md:px-10 py-7 md:py-12 transition-opacity duration-300 md:cursor-none ${
                  isDimmed ? "md:opacity-35" : "opacity-100"
                }`}
              >
                {/* Mobile Thumbnail */}
                <div className="md:hidden relative aspect-[2/1] w-full overflow-hidden rounded-2xl mb-4 bg-stone-200">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    unoptimized
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4">
                  <h3
                    className={`text-xl sm:text-3xl lg:text-4xl xl:text-5xl font-normal tracking-[-0.02em] text-stone-900 transition-transform duration-500 ease-out ${
                      isHovered ? "md:-translate-x-3 text-stone-950" : "translate-x-0"
                    }`}
                  >
                    {project.title}
                  </h3>

                  <div
                    className={`flex flex-col md:items-end gap-2 transition-transform duration-500 ease-out ${
                      isHovered ? "md:translate-x-3" : "translate-x-0"
                    }`}
                  >
                    <span className="text-sm md:text-base text-stone-700">
                      {project.role}
                    </span>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="border-b border-stone-300 uppercase pb-0.5"
                        >
                          {tech}
                        </span>
                      ))}
                      <span className="ml-1 font-mono text-stone-400">
                        {project.year}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Floating Cursor-Following Preview Modal (Desktop) */}
      <div
        ref={modalRef}
        aria-hidden="true"
        className="pointer-events-none hidden md:block fixed top-0 left-0 z-50 -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          initial={false}
          animate={
            modalState.active
              ? { scale: 1, opacity: 1 }
              : { scale: 0, opacity: 0 }
          }
          transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
          className="h-[240px] w-[420px] overflow-hidden rounded-xl border border-stone-300 shadow-[0_24px_70px_-15px_rgba(28,25,23,0.28)] bg-stone-200"
        >
          <div
            className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
            style={{
              transform: `translateY(${modalState.index * -100}%)`,
            }}
          >
            {SELECTED_PROJECTS.map((project) => (
              <div
                key={project.title}
                className="flex h-full w-full items-center justify-center p-6 bg-stone-200"
              >
                <div className="relative h-full w-full overflow-hidden rounded-lg border border-stone-300/80 shadow-sm">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    unoptimized
                    sizes="380px"
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
