"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import {
  VISIBLE_CERTIFICATIONS,
  type CertificationCategory,
  type CertificationItem,
} from "@/app/data/details";
import { playFair } from "@/app/lib/font";

const CATEGORIES: CertificationCategory[] = [
  "All",
  "Competency",
  "Cloud & Backend",
  "AI & General",
];

// Asymmetric 12-column bento span pattern that sums cleanly to 12 per row (7 items: 7+5, 4+8, 4+4+4)
const BENTO_SPANS = [
  "lg:col-span-7 aspect-[16/10]",
  "lg:col-span-5 aspect-[16/10] lg:aspect-auto",
  "lg:col-span-4 aspect-[4/3]",
  "lg:col-span-8 aspect-[16/10] lg:aspect-auto",
  "lg:col-span-4 aspect-[4/3]",
  "lg:col-span-4 aspect-[4/3]",
  "lg:col-span-4 aspect-[4/3]",
];

export default function CertificationsArchiveClient() {
  const [activeCategory, setActiveCategory] =
    useState<CertificationCategory>("All");
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedCert) return;
    window.lenis?.stop();
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.lenis?.start();
      window.removeEventListener("keydown", handleKey);
    };
  }, [selectedCert]);

  const filtered =
    activeCategory === "All"
      ? VISIBLE_CERTIFICATIONS
      : VISIBLE_CERTIFICATIONS.filter((c) => c.category === activeCategory);

  return (
    <>
      {/* Minimal Architectural Category Filter Tabs */}
      <div className="mt-10 md:mt-14 flex flex-wrap items-center gap-6 border-b border-stone-300 pb-4">
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          const count =
            category === "All"
              ? VISIBLE_CERTIFICATIONS.length
              : VISIBLE_CERTIFICATIONS.filter((c) => c.category === category).length;

          if (category !== "All" && count === 0) return null;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`hover-target relative pb-2 text-sm transition-colors md:cursor-none ${
                isActive
                  ? "text-stone-950 font-medium"
                  : "text-stone-500 hover:text-stone-950"
              }`}
            >
              <span>{category}</span>
              <span className="ml-1.5 font-mono text-[11px] text-stone-400">
                {String(count).padStart(2, "0")}
              </span>
              {isActive && (
                <motion.span
                  layoutId="certs-filter-underline"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-stone-950"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Seamless Borderless Zero-Gap Bento Image Grid */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-0 overflow-hidden bg-stone-200">
        {filtered.map((cert, index) => {
          const spanClass =
            filtered.length === 1
              ? "sm:col-span-2 lg:col-span-12 aspect-[16/10] max-h-[600px]"
              : activeCategory === "All"
              ? BENTO_SPANS[index % BENTO_SPANS.length]
              : filtered.length === 3
              ? "lg:col-span-4 aspect-[4/3]"
              : "lg:col-span-6 aspect-[16/10]";

          return (
            <motion.button
              key={cert.id}
              type="button"
              aria-label={cert.title}
              onClick={() => setSelectedCert(cert)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.4,
                delay: Math.min(index * 0.05, 0.25),
                ease: "easeOut",
              }}
              className={`group hover-target relative w-full min-h-[240px] lg:min-h-[300px] overflow-hidden bg-stone-200 text-left md:cursor-none ${spanClass}`}
            >
              <Image
                src={cert.image}
                alt={cert.title}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-100 via-stone-100/75 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 md:p-6 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 ease-out">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-stone-600">
                  {cert.category} · {cert.year}
                </span>
                <span className="mt-1 block text-base sm:text-lg font-medium tracking-tight text-stone-950 leading-snug">
                  {cert.title}
                </span>
                <span className="mt-0.5 block text-xs text-stone-700 truncate">
                  {cert.issuer}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Editorial Certificate Inspect Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setSelectedCert(null)}
            data-lenis-prevent
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 md:p-8 overscroll-contain"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 22 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-2xl border border-stone-300 bg-stone-100 text-stone-950 shadow-2xl will-change-transform"
            >
              <button
                type="button"
                aria-label="Close certificate preview"
                onClick={() => setSelectedCert(null)}
                className="hover-target hover-blob absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-stone-100/90 border border-stone-300 text-stone-800 hover:bg-stone-950 hover:text-stone-100 hover:border-stone-950 transition-colors md:cursor-none"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="w-full bg-stone-200/70 flex items-center justify-center">
                <Image
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  width={1800}
                  height={1272}
                  unoptimized
                  className="block w-auto max-w-full h-auto max-h-[75vh] object-contain"
                />
              </div>

              <div className="p-6 md:p-8 border-t border-stone-300">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-stone-500">
                  <span>{selectedCert.category}</span>
                  <span>{selectedCert.year}</span>
                </div>

                <h3
                  className={`mt-2 text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-stone-950 ${playFair.className}`}
                >
                  {selectedCert.title}
                </h3>

                <p className="mt-1 text-sm text-stone-700">
                  {selectedCert.issuer}
                </p>

                <p className="mt-4 text-sm text-stone-500 leading-relaxed">
                  {selectedCert.summary}
                </p>

                <div className="mt-5 pt-4 border-t border-stone-300 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-stone-600">
                    {selectedCert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="border-b border-stone-300 uppercase pb-0.5"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {selectedCert.verifyUrl && (
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-target inline-flex items-center gap-1.5 text-xs font-mono text-stone-600 hover:text-stone-950 border-b border-stone-400 hover:border-stone-950 pb-0.5 transition-colors md:cursor-none"
                    >
                      <span>
                        Verify{selectedCert.credentialId ? ` · ${selectedCert.credentialId}` : ""}
                      </span>
                      <span>↗</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
