"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import TextAnimate from "../components/textAnimate";
import RiseReveal from "../components/riseReveal";
import { playFair } from "../lib/font";
import {
  VISIBLE_CERTIFICATIONS,
  type CertificationItem,
} from "../data/details";

const SELECTED_CERTIFICATIONS = VISIBLE_CERTIFICATIONS.slice(0, 4);

export default function Certifications() {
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

  const renderHoverCaption = (cert: CertificationItem, compact = false) => (
    <>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-100 via-stone-100/75 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 md:p-6 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 ease-out">
        <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-stone-600">
          {cert.category} · {cert.year}
        </span>
        <span
          className={`mt-1 block font-medium tracking-tight text-stone-950 leading-snug ${
            compact ? "text-sm sm:text-base" : "text-base md:text-lg"
          }`}
        >
          {cert.title}
        </span>
        <span className="mt-0.5 block text-xs text-stone-700 truncate">
          {cert.issuer}
        </span>
      </div>
    </>
  );

  const [first, second, third, fourth] = SELECTED_CERTIFICATIONS;

  return (
    <section
      id="certifications"
      data-nav-theme="light"
      className="py-12 md:py-16 container mx-auto"
    >
      <div className="grid md:flex lg:grid-cols-2 md:px-0 px-6 justify-between gap-6 md:gap-10 items-end">
        <div className="flex flex-col gap-2">
          <span className="text-sm text-stone-500">
            Selected / certifications
          </span>
          <div
            className={`xl:text-7xl lg:text-6xl md:text-5xl text-4xl md:max-w-full max-w-xl ${playFair.className}`}
          >
            <TextAnimate text="Verified credentials & recognized milestones." />
          </div>
        </div>

        <RiseReveal
          className="lg:w-150 flex flex-col items-start gap-4"
          delay={0.08}
        >
          <p className="text-stone-500 md:text-base text-sm">
            Formal engineering certifications, cloud fundamentals, and city-level
            competition awards backing my hands-on software and design work.
          </p>
          <Link
            href="/certifications"
            className="group hover-target hover-blob inline-flex items-center gap-2 text-sm text-stone-500 hover:text-stone-950 border-b border-stone-400 hover:border-stone-950 pb-0.5 transition-colors md:cursor-none"
          >
            <span>View all certifications</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </RiseReveal>
      </div>

      {/* Seamless Borderless Zero-Gap Editorial Bento Image Grid (adapts cleanly to 1..4 real certs) */}
      {SELECTED_CERTIFICATIONS.length === 1 && first ? (
        <div className="mt-12 md:mt-14 overflow-hidden bg-stone-200">
          <motion.button
            type="button"
            aria-label={first.title}
            onClick={() => setSelectedCert(first)}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="group hover-target relative aspect-[16/10] max-h-[600px] w-full overflow-hidden bg-stone-200 text-left md:cursor-none"
          >
            <Image
              src={first.image}
              alt={first.title}
              fill
              unoptimized
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {renderHoverCaption(first)}
          </motion.button>
        </div>
      ) : SELECTED_CERTIFICATIONS.length === 2 ? (
        <div className="mt-12 md:mt-14 grid grid-cols-1 md:grid-cols-2 gap-0 overflow-hidden bg-stone-200">
          {SELECTED_CERTIFICATIONS.map((cert, i) => (
            <motion.button
              key={cert.id}
              type="button"
              aria-label={cert.title}
              onClick={() => setSelectedCert(cert)}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: i * 0.06, ease: "easeOut" }}
              className="group hover-target relative aspect-[16/10] w-full overflow-hidden bg-stone-200 text-left md:cursor-none"
            >
              <Image
                src={cert.image}
                alt={cert.title}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {renderHoverCaption(cert)}
            </motion.button>
          ))}
        </div>
      ) : (
        <div className="mt-12 md:mt-14 grid grid-cols-1 md:grid-cols-12 gap-0 overflow-hidden bg-stone-200">
          {/* Tile 1: Large Featured Left Tile */}
          {first && (
            <motion.button
              type="button"
              aria-label={first.title}
              onClick={() => setSelectedCert(first)}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="group hover-target relative md:col-span-7 md:row-span-2 aspect-[4/3] md:aspect-auto md:min-h-[520px] w-full overflow-hidden bg-stone-200 text-left md:cursor-none"
            >
              <Image
                src={first.image}
                alt={first.title}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {renderHoverCaption(first)}
            </motion.button>
          )}

          {/* Tile 2: Top Right Wide Tile */}
          {second && (
            <motion.button
              type="button"
              aria-label={second.title}
              onClick={() => setSelectedCert(second)}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.06, ease: "easeOut" }}
              className="group hover-target relative md:col-span-5 aspect-[16/10] md:aspect-auto md:min-h-[260px] w-full overflow-hidden bg-stone-200 text-left md:cursor-none"
            >
              <Image
                src={second.image}
                alt={second.title}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {renderHoverCaption(second)}
            </motion.button>
          )}

          {/* Bottom Right Split: Tiles 3 & 4 */}
          {(third || fourth) && (
            <div
              className={`md:col-span-5 grid gap-0 ${
                third && fourth ? "grid-cols-2" : "grid-cols-1"
              }`}
            >
              {third && (
                <motion.button
                  type="button"
                  aria-label={third.title}
                  onClick={() => setSelectedCert(third)}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
                  className="group hover-target relative aspect-square md:aspect-auto md:min-h-[260px] w-full overflow-hidden bg-stone-200 text-left md:cursor-none"
                >
                  <Image
                    src={third.image}
                    alt={third.title}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 50vw, 21vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {renderHoverCaption(third, Boolean(fourth))}
                </motion.button>
              )}

              {fourth && (
                <motion.button
                  type="button"
                  aria-label={fourth.title}
                  onClick={() => setSelectedCert(fourth)}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: 0.18, ease: "easeOut" }}
                  className="group hover-target relative aspect-square md:aspect-auto md:min-h-[260px] w-full overflow-hidden bg-stone-200 text-left md:cursor-none"
                >
                  <Image
                    src={fourth.image}
                    alt={fourth.title}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 50vw, 21vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {renderHoverCaption(fourth, true)}
                </motion.button>
              )}
            </div>
          )}
        </div>
      )}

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
    </section>
  );
}
