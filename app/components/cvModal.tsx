"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X, Printer, Mail, ArrowUpRight, MapPin } from "lucide-react";
import { PROFILE, PROJECTS, TIMELINE } from "../data/portfolio";
import { playFair } from "../lib/font";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function CvModal({ isOpen, onClose }: Props) {
  useEffect(() => {
    if (!isOpen) return;

    window.lenis?.stop();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.lenis?.start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/65 backdrop-blur-md p-4 md:p-8"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-stone-100 text-stone-950 border border-stone-300 shadow-2xl p-6 md:p-10"
      >
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-stone-300 print:hidden">
          <span className="text-xs uppercase tracking-widest text-stone-500 font-mono">
            Curriculum Vitae — {new Date().getFullYear()} Edition
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="hover-target hover-blob inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-medium text-stone-900 hover:bg-stone-200 transition"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <a
              href={PROFILE.socials.email}
              className="hover-target hover-blob inline-flex items-center gap-2 rounded-full bg-stone-950 px-4 py-2 text-xs font-medium text-white hover:bg-amber-500 hover:text-stone-950 transition"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Hire / Contact</span>
            </a>
            <button
              onClick={onClose}
              aria-label="Close CV modal"
              className="hover-target hover-blob inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-800 hover:bg-stone-950 hover:text-white transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 py-8 border-b border-stone-300">
          <div className="flex items-center gap-5">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-stone-300 bg-stone-200">
              <Image
                src="/images/fd.png"
                alt={PROFILE.name}
                fill
                sizes="80px"
                className="object-cover object-top"
              />
            </div>
            <div>
              <h2 className={`text-3xl md:text-4xl font-semibold ${playFair.className}`}>
                {PROFILE.name}
              </h2>
              <p className="text-stone-600 mt-1 font-medium">
                Fullstack Web Developer • IT Support & Client Trainer
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-stone-500">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {PROFILE.location}
                </span>
                <span>•</span>
                <a href={PROFILE.socials.email} className="underline hover:text-stone-900">
                  {PROFILE.email}
                </a>
                <span>•</span>
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-stone-900"
                >
                  github.com/{PROFILE.githubUsername}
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
            Software Engineering graduate (SMK Wiraswasta Cimahi, 87.3 average) with {PROFILE.yearsOfExperience}+ years
            of hands-on experience designing, building, and supporting fullstack web applications. Proven track record across{" "}
            <strong>PT Indiga Nusa Digitama</strong> (Fullstack Developer, IT Support & Client Trainer),{" "}
            <strong>PT ForIT Asta Solusindo</strong> (Python/Django Web Intern), and {PROFILE.projectsCompleted}+ public
            software repositories spanning Laravel, Next.js, React, TypeScript, and UI/Graphic Design.
          </p>
        </div>

        {/* Experience & Education */}
        <div className="py-6 border-b border-stone-300">
          <h3 className="text-xs font-mono uppercase tracking-widest text-stone-500 mb-4">
            Experience, Awards & Education
          </h3>
          <div className="space-y-5">
            {TIMELINE.map((item, idx) => (
              <div key={idx} className="flex flex-col md:flex-row md:justify-between gap-1">
                <div className="md:max-w-xl">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-stone-900">{item.title}</h4>
                    <span className="text-xs text-stone-500">— {item.subtitle}</span>
                  </div>
                  <p className="text-xs text-stone-600 mt-1 leading-relaxed">{item.desc}</p>
                </div>
                <span className="text-xs font-mono text-stone-500 shrink-0">{item.year}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Projects */}
        <div className="py-6 border-b border-stone-300">
          <h3 className="text-xs font-mono uppercase tracking-widest text-stone-500 mb-4">
            Key Software Projects
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {PROJECTS.slice(0, 6).map((proj) => (
              <a
                key={proj.id}
                href={proj.liveUrl || proj.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-stone-300 bg-white/70 p-4 hover:border-stone-950 transition"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-medium text-sm text-stone-950 group-hover:underline">
                    {proj.title}
                  </h4>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-stone-400 group-hover:text-stone-950" />
                </div>
                <p className="text-xs text-stone-600 mt-1.5 line-clamp-2">{proj.summary}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {proj.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-stone-200 text-stone-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Technical Skills */}
        <div className="pt-6">
          <h3 className="text-xs font-mono uppercase tracking-widest text-stone-500 mb-3">
            Core Stack & Tools
          </h3>
          <div className="grid sm:grid-cols-2 gap-3 text-xs text-stone-700">
            <div>
              <span className="font-semibold text-stone-950">Frontend: </span>
              Next.js, React 19, TypeScript, JavaScript, Tailwind CSS, Inertia.js, Livewire, GSAP, Leaflet
            </div>
            <div>
              <span className="font-semibold text-stone-950">Backend & Data: </span>
              Laravel, PHP 8.3, Python, Django, Node.js, Express.js, Filament, MySQL, PostgreSQL, REST API
            </div>
            <div>
              <span className="font-semibold text-stone-950">Design & Media: </span>
              Figma, Adobe Illustrator, Adobe Photoshop, Canva, UI/UX Prototyping, Brand Packaging
            </div>
            <div>
              <span className="font-semibold text-stone-950">Workflow & Delivery: </span>
              Git, Docker, Linux, Vercel, Chrome Extensions (MV3), Client Software Training, Fast Typing (112 WPM)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
