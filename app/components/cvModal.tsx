"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Printer, Mail, ArrowUpRight, MapPin, Globe } from "lucide-react";
import { PROFILE, TIMELINE } from "../data/portfolio";
import { PROJECT_DETAILS } from "../data/details";
import { playFair } from "../lib/font";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function CvModal({ isOpen, onClose }: Props) {
  useEffect(() => {
    if (!isOpen) return;

    window.lenis?.stop();
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.lenis?.start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          data-lenis-prevent
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/65 backdrop-blur-md p-4 md:p-8 overscroll-contain"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-3xl bg-stone-100 text-stone-950 border border-stone-300 shadow-2xl p-6 md:p-10 will-change-transform"
          >
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-stone-300 print:hidden">
          <span className="text-xs uppercase tracking-widest text-stone-500 font-mono">
            Curriculum Vitae — {new Date().getFullYear()} Edition
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="hover-target hover-blob inline-flex items-center gap-2 rounded-full border border-stone-300 px-4 py-2 text-xs font-medium text-stone-900 hover:border-stone-950 transition md:cursor-none"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <a
              href={PROFILE.socials.email}
              className="hover-target hover-blob inline-flex items-center gap-2 rounded-full border border-stone-300 px-4 py-2 text-xs font-medium text-stone-900 hover:border-stone-950 transition md:cursor-none"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Hire / Contact</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV modal"
              className="hover-target hover-blob inline-flex h-9 w-9 items-center justify-center rounded-full bg-stone-950 text-white hover:bg-stone-800 transition md:cursor-none"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 py-8 border-b border-stone-300">
          <div className="flex items-start sm:items-center gap-5">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-stone-300 bg-stone-200">
              <Image
                src="/images/cvimage.png"
                alt={PROFILE.name}
                fill
                sizes="80px"
                className="object-cover object-top"
              />
            </div>
            <div>
              <h2
                className={`text-3xl md:text-4xl font-normal tracking-tight ${playFair.className}`}
              >
                {PROFILE.name}
              </h2>
              <p className="text-stone-600 mt-1 text-sm md:text-base">
                Full-Stack Developer · System Automation &amp; UI Designer
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2.5 text-xs text-stone-500">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {PROFILE.location}
                </span>
                <a
                  href={PROFILE.socials.email}
                  className="underline hover:text-stone-950 transition-colors"
                >
                  {PROFILE.email}
                </a>
                <a
                  href={PROFILE.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline hover:text-stone-950 transition-colors"
                >
                  <Globe className="w-3.5 h-3.5" />
                  {PROFILE.websiteLabel}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="py-6 border-b border-stone-300">
          <h3 className="text-xs font-mono uppercase tracking-widest text-stone-500 mb-3">
            Profile Summary
          </h3>
          <p className="text-sm leading-relaxed text-stone-700">
            Software Engineering graduate (SMK Wiraswasta Cimahi, {PROFILE.educationScore} average) and current
            D3 English student at <strong>Politeknik Negeri Bandung (POLBAN)</strong> with{" "}
            {PROFILE.yearsOfExperience}+ years of hands-on experience across Full-Stack Web &amp; Android
            Development, System Automation, DevOps, and IT Support. Previously engineered production web/mobile
            systems, workflow automation, and client training at{" "}
            <strong>PT Indiga Nusa Digitama (TokowebID)</strong> and interned on a Python/Django marketplace at{" "}
            <strong>PT ForIT Asta Solusindo (sekolahan.id)</strong>, with {PROFILE.projectsCompleted}+ shipped
            repositories spanning Laravel, Next.js, AI/ML pipelines, and visual design.
          </p>
        </div>

        {/* Experience & Education */}
        <div className="py-6 border-b border-stone-300">
          <h3 className="text-xs font-mono uppercase tracking-widest text-stone-500 mb-4">
            Experience, Awards &amp; Education
          </h3>
          <div className="space-y-5">
            {TIMELINE.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col md:flex-row md:justify-between gap-1.5"
              >
                <div className="md:max-w-xl">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <h4 className="font-semibold w-full text-stone-900">
                      {item.title}
                    </h4>
                    <span className="text-xs text-stone-500">
                      {item.subtitle}
                    </span>
                  </div>
                  <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <span className="text-xs font-mono text-stone-500 shrink-0">
                  {item.year}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Projects */}
        <div className="py-6 border-b border-stone-300">
          <h3 className="text-xs font-mono uppercase tracking-widest text-stone-500 mb-4">
            Selected Software Projects
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {PROJECT_DETAILS.map((proj) => (
              <Link
                key={proj.slug}
                href={`/projects/${proj.slug}`}
                onClick={onClose}
                className="group border-t border-stone-300 pt-4 pb-2 transition md:cursor-none"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-medium text-sm text-stone-700 group-hover:text-stone-950 transition-colors">
                    {proj.title}
                  </h4>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-stone-400 group-hover:text-stone-950 transition-colors" />
                </div>
                <p className="text-xs text-stone-500 mt-1.5 line-clamp-2 leading-relaxed">
                  {proj.summary}
                </p>
                <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2.5">
                  {proj.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono uppercase text-stone-500 border-b border-stone-300 pb-0.5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Technical Skills */}
        <div className="py-6 border-b border-stone-300">
          <h3 className="text-xs font-mono uppercase tracking-widest text-stone-500 mb-3">
            Technical Skills &amp; Stack
          </h3>
          <div className="grid sm:grid-cols-2 gap-3.5 text-xs text-stone-600 leading-relaxed">
            <div>
              <span className="font-semibold text-stone-950">Languages: </span>
              PHP, TypeScript, JavaScript, Python, Dart, SQL, C#, C++
            </div>
            <div>
              <span className="font-semibold text-stone-950">Web &amp; AI: </span>
              Laravel, Next.js, React, Django, Node.js, Express.js, Tailwind CSS, REST APIs, Python ML, Gemini LLM
            </div>
            <div>
              <span className="font-semibold text-stone-950">Mobile &amp; Automation: </span>
              Flutter, Android Development, Workflow Automation, Scheduled Tasks, Google Apps Script
            </div>
            <div>
              <span className="font-semibold text-stone-950">DevOps &amp; Cloud: </span>
              Docker, Nginx, Linux, Git, GitHub, Cloudflare, SSL/TLS, CI/CD, Firebase, Google Cloud, AWS
            </div>
            <div>
              <span className="font-semibold text-stone-950">Design &amp; Media: </span>
              Figma, Adobe Illustrator, Adobe Lightroom, CapCut, Canva, Brand &amp; Packaging Design
            </div>
            <div>
              <span className="font-semibold text-stone-950">Support &amp; Craft: </span>
              System &amp; App Troubleshooting, Client Training, Database Optimization, Typing ({PROFILE.typingSpeedWpm} WPM)
            </div>
          </div>
        </div>

        {/* Certifications & Languages */}
        <div className="pt-6 grid sm:grid-cols-2 gap-6 text-xs text-stone-600">
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-stone-500 mb-2.5">
              Certifications
            </h3>
            <ul className="space-y-1.5">
              {PROFILE.certifications.map((cert) => (
                <li key={cert} className="text-stone-700">
                  · {cert}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-stone-500 mb-2.5">
              Languages
            </h3>
            <ul className="space-y-1.5">
              {PROFILE.languages.map((lang) => (
                <li key={lang} className="text-stone-700">
                  · {lang}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </motion.div>
      )}
    </AnimatePresence>
  );
}
