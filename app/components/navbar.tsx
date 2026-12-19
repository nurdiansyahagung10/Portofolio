"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import BackdropBlur from "./backdropBlur";
import ButtonAnimate from "./buttonAnimate";
import ParallaxHover from "./paralaxHover";

const NAV_ITEMS = [
  { id: "about", label: "About", href: "#about" },
  { id: "work", label: "Work", href: "#work" },
  { id: "exp", label: "Experience", href: "#exp" },
] as const;

type SectionId = (typeof NAV_ITEMS)[number]["id"];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDarkBg, setIsDarkBg] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);

  const scrollTo = useCallback((target: string) => {
    setIsOpen(false);
    if (window.lenis) {
      window.lenis.scrollTo(target);
      return;
    }
    const el = document.querySelector(target);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    const updateNavState = () => {
      const probeY = 44;
      const themedEls =
        document.querySelectorAll<HTMLElement>("[data-nav-theme]");

      let matchedTheme: string | null = null;
      themedEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          matchedTheme = el.dataset.navTheme ?? null;
        }
      });
      if (matchedTheme !== null) {
        setIsDarkBg(matchedTheme === "dark");
      }

      const sectionProbeY = window.innerHeight * 0.35;
      let currentActive: SectionId | null = null;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= sectionProbeY) {
          currentActive = item.id;
        }
      }
      setActiveSection(currentActive);
    };

    updateNavState();
    window.addEventListener("scroll", updateNavState, { passive: true });
    window.addEventListener("resize", updateNavState);
    return () => {
      window.removeEventListener("scroll", updateNavState);
      window.removeEventListener("resize", updateNavState);
    };
  }, []);

  return (
    <nav className="p-4 w-full z-40 fixed top-0 right-0 pointer-events-none">
      <div className="flex justify-between w-full items-center">
        {/* Desktop Pill Navbar (Original Translucent Style) */}
        <div className="hidden md:flex mt-3 justify-center w-full items-center">
          <div
            className={`
              pointer-events-auto flex items-center justify-between gap-4 p-1.5 ps-6 rounded-4xl
              transition-all duration-300 backdrop-blur-lg
              ${
                isDarkBg
                  ? "bg-white/5 text-white"
                  : "bg-black/5 text-black"
              }
            `}
          >
            <div className="flex items-center gap-6">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.href)}
                    className="relative hover-target hover-blob px-3 py-1 rounded-full transition-colors md:cursor-none"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className={`absolute inset-0 rounded-full -z-10 ${
                          isDarkBg ? "bg-white/15" : "bg-black/10"
                        }`}
                      />
                    )}
                    {item.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => scrollTo("#footer")}
                className="md:cursor-none"
              >
                <ParallaxHover className="hover-target hover-blob">
                  <ButtonAnimate className="bg-black!" value="Contact" />
                </ParallaxHover>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Floating Drawer */}
        <div className="w-full mt-3 md:hidden flex justify-end relative">
          <motion.div
            animate={
              isOpen
                ? { width: "85vw", height: "80vh", borderRadius: 32 }
                : { width: 56, height: 56, borderRadius: 24 }
            }
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="pointer-events-auto absolute top-0 right-0 bg-black text-white flex flex-col overflow-hidden z-20"
          >
            <div className="flex justify-end shrink-0">
              <button
                type="button"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                onClick={() => setIsOpen((prev) => !prev)}
                className="w-14 h-14 flex justify-center items-center shrink-0"
              >
                <div className="flex flex-col gap-1.25">
                  <span
                    className={`w-6 h-0.5 rounded-2xl bg-white transition duration-300 ${
                      isOpen ? "rotate-45 translate-y-1.75" : ""
                    }`}
                  />
                  <span
                    className={`w-6 h-0.5 rounded-2xl bg-white transition duration-300 ${
                      isOpen ? "scale-0" : "scale-100"
                    }`}
                  />
                  <span
                    className={`w-6 h-0.5 rounded-2xl bg-white transition duration-300 ${
                      isOpen ? "-rotate-45 -translate-y-1.75" : ""
                    }`}
                  />
                </div>
              </button>
            </div>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="p-6 pt-2 flex h-full justify-between flex-col gap-5 overflow-auto"
                >
                  {NAV_ITEMS.map((item, i) => (
                    <motion.a
                      key={item.id}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(item.href);
                      }}
                      initial={{ y: 18, opacity: 0, filter: "blur(3px)" }}
                      animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                      exit={{ y: 10, opacity: 0 }}
                      transition={{
                        delay: 0.1 + i * 0.06,
                        duration: 0.35,
                        ease: "easeOut",
                      }}
                      className="flex justify-between items-center border-b border-white/10 pb-3"
                    >
                      <span className="text-3xl">{item.label}</span>
                      <span className="text-xl text-stone-400">+</span>
                    </motion.a>
                  ))}

                  <motion.a
                    href="#footer"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo("#footer");
                    }}
                    initial={{ y: 18, opacity: 0, filter: "blur(3px)" }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: 10, opacity: 0 }}
                    transition={{
                      delay: 0.28,
                      duration: 0.35,
                      ease: "easeOut",
                    }}
                    className="flex justify-between items-center border-b border-white/10 pb-3"
                  >
                    <span className="text-3xl">Contact</span>
                    <span className="text-xl text-amber-400">+</span>
                  </motion.a>

                  <div className="flex-1" />

                  <motion.div
                    initial={{ y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 0.35, duration: 0.3 }}
                    className="flex flex-col items-center gap-2 text-center"
                  >
                    <span className="text-xl">👋 Nice to see you!</span>
                    <p className="text-stone-400 text-sm">
                      I&apos;m Agung Nurdiansyah, software engineer based in
                      Cimahi, Indonesia.
                    </p>
                    <span className="text-xs text-stone-500">
                      Made by Agung © {new Date().getFullYear()}
                    </span>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      <BackdropBlur isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </nav>
  );
}
