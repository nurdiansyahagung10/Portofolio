"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { playFair } from "../lib/font";
import { smoothScrollTo } from "../lib/smoothScroll";
import TextAnimate from "../components/textAnimate";
import RiseReveal from "../components/riseReveal";
import ParallaxHover from "../components/paralaxHover";
import ButtonAnimate from "../components/buttonAnimate";

const EMAIL = "nurdiansyahagung385@gmail.com";

type Props = {
  onOpenContact?: () => void;
};

export default function Footer({ onOpenContact }: Props) {
  const [localTime, setLocalTime] = useState("");
  const [copied, setCopied] = useState(false);

  const scrollTo = (target: string | number) => {
    smoothScrollTo(target);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  useEffect(() => {
    const updateClock = () => {
      setLocalTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          timeZone: "Asia/Jakarta",
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative bg-stone-950">
      {/* Clean Editorial Pre-Footer Collaboration Section */}
      <div
        data-nav-theme="light"
        className="relative z-20 bg-stone-100 text-stone-950 rounded-b-4xl py-16 md:py-22"
      >
        <div className="container mx-auto md:px-0 px-6">
          {/* Top Architectural Meta Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-stone-300 text-xs md:text-sm text-stone-500">
            <span>Next / collaboration</span>
            <span className="inline-flex items-center font-mono text-xs text-stone-700">
              <span>Available for freelance &amp; full-time roles</span>
            </span>
          </div>

          {/* Center Editorial Statement */}
          <div className="py-10 md:py-14 flex flex-col items-start gap-6">
            <h2
              className={`max-w-5xl text-4xl sm:text-6xl md:text-7xl xl:text-[5.25rem] font-normal leading-[1.08] tracking-[-0.025em] text-stone-950 ${playFair.className}`}
            >
              <TextAnimate text="Have an idea in mind?" />
              <span className="block mt-1 italic">
                <TextAnimate text="Let's build it together." />
              </span>
            </h2>

            <RiseReveal delay={0.1}>
              <p className="max-w-xl text-sm md:text-base text-stone-500 leading-relaxed">
                Whether it&apos;s a fullstack web platform, an interactive
                frontend, or a product from zero to launch — I&apos;d love to
                hear what you&apos;re working on.
              </p>
            </RiseReveal>
          </div>

          {/* 3-Column Architectural Action Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 border-y border-stone-300">
            {/* Copy Email Cell */}
            <div className="py-8 md:pe-8 md:border-e border-b md:border-b-0 border-stone-300 flex flex-col justify-between gap-4">
              <span className="text-xs font-mono uppercase tracking-widest text-stone-500">
                Direct Email
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor-text={copied ? "Copied!" : "Copy email"}
                className="group hover-target hover-blob flex items-center justify-between gap-3 text-left md:cursor-none"
              >
                <span className="text-sm sm:text-base font-medium text-stone-600 truncate group-hover:text-stone-950 transition-colors">
                  {EMAIL}
                </span>
                <span className="shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-full border border-stone-300 bg-stone-200/70 text-stone-800 group-hover:bg-stone-950 group-hover:text-white transition-colors">
                  <AnimatePresence mode="wait">
                    {copied ? (
                      <motion.span
                        key="check"
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.6, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.6, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
              </button>
            </div>

            {/* Availability & Response Time Cell */}
            <div className="py-8 md:px-8 md:border-e border-b md:border-b-0 border-stone-300 flex flex-col justify-between gap-4">
              <span className="text-xs font-mono uppercase tracking-widest text-stone-500">
                Engagement
              </span>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm sm:text-base font-medium text-stone-900">
                  Freelance &amp; Full-Time
                </span>
                <span className="text-xs font-mono text-stone-500">
                  Replies &lt; 24h
                </span>
              </div>
            </div>

            {/* Location & Quick Links Cell */}
            <div className="py-8 md:ps-8 flex flex-col justify-between gap-4">
              <span className="text-xs font-mono uppercase tracking-widest text-stone-500">
                Elsewhere
              </span>
              <div className="flex items-center gap-6 text-sm text-stone-800">
                <a
                  href="https://github.com/nurdiansyahagung10"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-target hover-blob border-b border-stone-300 hover:border-stone-950 pb-0.5 transition-colors md:cursor-none"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://www.linkedin.com/search/results/all/?keywords=Agung%20Nurdiansyah"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-target hover-blob border-b border-stone-300 hover:border-stone-950 pb-0.5 transition-colors md:cursor-none"
                >
                  LinkedIn ↗
                </a>
                <a
                  href="https://www.instagram.com/i_yansea"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-target hover-blob border-b border-stone-300 hover:border-stone-950 pb-0.5 transition-colors md:cursor-none"
                >
                  Instagram ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Curtain-Reveal Dark Footer (static on mobile so tall footers never clip) */}
      <footer
        id="footer"
        data-nav-theme="dark"
        className="bg-stone-950 flex md:sticky z-10 md:bottom-0 flex-col overflow-hidden items-center justify-end text-white py-14 md:py-16 px-6 md:px-16 lg:px-24"
      >
        <div className="w-full flex-col justify-center">
          <div className="flex flex-col md:flex-row justify-between gap-10">
            <div className="max-w-7xl grid grid-cols-2 md:grid-cols-4 w-full gap-10">
              <div>
                <h4 className="text-lg border-b border-stone-800 pb-1 text-stone-500 mb-3">
                  Navigation
                </h4>
                <ul className="space-y-2 opacity-80">
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo("#about")}
                      className="hover-target hover-blob hover:text-amber-400 transition-colors"
                    >
                      About
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo("#work")}
                      className="hover-target hover-blob hover:text-amber-400 transition-colors"
                    >
                      Work
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo("#exp")}
                      className="hover-target hover-blob hover:text-amber-400 transition-colors"
                    >
                      Experience
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo(0)}
                      className="hover-target hover-blob hover:text-amber-400 transition-colors"
                    >
                      Back to Top
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg border-b border-stone-800 pb-1 text-stone-500 mb-3">
                  Social
                </h4>
                <ul className="space-y-2 opacity-80">
                  <li>
                    <a
                      href="https://www.instagram.com/i_yansea"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-target hover-blob hover:text-amber-400 transition-colors"
                    >
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.linkedin.com/search/results/all/?keywords=Agung%20Nurdiansyah"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-target hover-blob hover:text-amber-400 transition-colors"
                    >
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/nurdiansyahagung10"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-target hover-blob hover:text-amber-400 transition-colors"
                    >
                      GitHub
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg border-b border-stone-800 pb-1 text-stone-500 mb-3">
                  Local time
                </h4>
                <ul className="space-y-2 opacity-80">
                  <li className="tabular-nums">
                    {localTime ? `${localTime} UTC+7` : "WIB (UTC+7)"}
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg border-b border-stone-800 pb-1 text-stone-500 mb-3">
                  Version
                </h4>
                <ul className="space-y-2 opacity-80">
                  <li>{new Date().getFullYear()} © Edition</li>
                </ul>
              </div>
            </div>

            <div className="flex items-start md:items-center">
              <ParallaxHover>
                <button
                  type="button"
                  onClick={() =>
                    onOpenContact
                      ? onOpenContact()
                      : (window.location.href = `mailto:${EMAIL}`)
                  }
                  className="hover-target hover-blob inline-block md:cursor-none"
                >
                  <ButtonAnimate
                    value="Let's Talk"
                    className="py-3! px-12! bg-amber-500! text-black!"
                  />
                </button>
              </ParallaxHover>
            </div>
          </div>

          <div className="mt-12 text-center text-sm opacity-50">
            © {new Date().getFullYear()} Agung nurdiansyah. All rights reserved.
          </div>
        </div>
      </footer>
    </section>
  );
}
