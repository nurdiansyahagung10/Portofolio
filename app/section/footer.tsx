"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { playFair } from "../lib/font";
import ParallaxHover from "../components/paralaxHover";
import ButtonAnimate from "../components/buttonAnimate";

const LOGOS = [
  { src: "/images/logos/chat-gpt (1).png", alt: "ChatGPT", top: "4%", left: "52%" },
  { src: "/images/logos/cloud.png", alt: "Cloud", top: "10%", left: "88%" },
  { src: "/images/logos/f.png", alt: "Figma", top: "14%", left: "14%" },
  { src: "/images/logos/photoshop.png", alt: "Photoshop", top: "8%", left: "2%" },
  { src: "/images/logos/i.jpg", alt: "Illustrator", top: "24%", left: "72%" },
  {
    src: "/images/logos/visual-studio-code.webp",
    alt: "VS Code",
    top: "76%",
    left: "6%",
  },
  { src: "/images/logos/g.png", alt: "GitHub", top: "68%", left: "86%" },
];

export default function Footer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [localTime, setLocalTime] = useState("");

  const scrollTo = (target: string | number) => {
    if (window.lenis) {
      window.lenis.scrollTo(target);
      return;
    }
    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
      return;
    }
    document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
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

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const logoInners = gsap.utils.toArray<HTMLElement>(".footer-logo-inner");
      const logoWrappers = gsap.utils.toArray<HTMLElement>(".footer-logo");
      const textLines = gsap.utils.toArray<HTMLElement>(".footer-text");

      logoInners.forEach((el, i) => {
        gsap.to(el, {
          x: gsap.utils.random(-28, 28),
          y: gsap.utils.random(-32, 32),
          rotation: gsap.utils.random(-6, 6),
          duration: gsap.utils.random(2.8, 4.8),
          delay: i * 0.15,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });

      if (textLines.length) {
        tl.fromTo(
          textLines,
          { y: 90, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.35,
            duration: 0.8,
            ease: "power3.out",
          },
          0
        );
      }

      logoWrappers.forEach((el, i) => {
        const direction = i % 2 === 0 ? -1 : 1;
        tl.to(
          el,
          {
            yPercent: direction * (18 + (i % 3) * 12),
            ease: "none",
            duration: 1.5,
          },
          0
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative">
      <div
        ref={containerRef}
        className="relative z-20 h-[240vh] bg-stone-950"
      >
        <div
          data-nav-theme="light"
          className="sticky top-0 h-screen bg-stone-100 grid rounded-b-4xl place-items-center overflow-hidden px-6 md:px-24 xl:px-40"
        >
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            <div className="relative w-full max-w-6xl aspect-[1.8]">
              {LOGOS.map((logo, i) => (
                <div
                  key={logo.src}
                  className="absolute footer-logo will-change-transform"
                  style={{ top: logo.top, left: logo.left }}
                >
                  <div
                    className={`footer-logo-inner relative w-14 h-14 md:w-20 md:h-20 rounded-2xl overflow-hidden shadow-lg will-change-transform ${
                      i < 3 ? "-translate-y-12 md:translate-y-0" : "translate-y-12 md:translate-y-0"
                    }`}
                  >
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 text-center">
            <h2 className="flex flex-col items-center gap-6">
              <span className="text-lg md:text-xl text-stone-500">
                Not the end, just part of the process
              </span>

              <div
                className={`grid gap-2 md:gap-5 text-4xl md:text-6xl font-semibold ${playFair.className}`}
              >
                <span className="footer-text will-change-transform">
                  Lessons learned
                </span>
                <span className="footer-text will-change-transform">
                  still improving
                </span>
                <span className="footer-text will-change-transform">
                  More to be built
                </span>
              </div>
            </h2>
          </div>
        </div>
      </div>

      <footer
        id="footer"
        data-nav-theme="dark"
        className="bg-stone-950 flex sticky z-10 bottom-0 flex-col overflow-hidden items-center justify-end text-white py-16 px-6 md:px-24"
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
                      href="https://www.instagram.com/"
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
                <a
                  href="mailto:nurdiansyahagung385@gmail.com"
                  className="hover-target hover-blob inline-block"
                >
                  <ButtonAnimate
                    value="Let's Talk"
                    className="py-3! px-12! bg-amber-500! text-black!"
                  />
                </a>
              </ParallaxHover>
            </div>
          </div>

          <div className="mt-12 text-center text-sm opacity-50">
            © {new Date().getFullYear()} Yasya. All rights reserved.
          </div>
        </div>
      </footer>
    </section>
  );
}
