"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Mail, X } from "lucide-react";
import { SiGithub, SiInstagram } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import { playFair } from "../lib/font";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const EMAIL = "nurdiansyahagung385@gmail.com";

export default function ContactModal({ isOpen, onClose }: Props) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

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

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSendQuickMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      name.trim()
        ? `Project Inquiry from ${name.trim()}`
        : "Project Inquiry — Portfolio"
    );
    const body = encodeURIComponent(message.trim());
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setName("");
    setMessage("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
          data-lenis-prevent
          className="fixed inset-0 z-100 flex items-end justify-center bg-black/55 backdrop-blur-sm p-0 sm:p-4 overscroll-contain"
        >
          <motion.div
            initial={{ y: "100%", opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0.6 }}
            transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg max-h-[88vh] overflow-y-auto overscroll-contain rounded-t-[2rem] sm:rounded-[2rem] bg-stone-100 text-stone-950 border border-stone-300 shadow-[0_-20px_60px_rgba(0,0,0,0.28)] px-6 pt-3 pb-7 will-change-transform"
          >
            {/* Mobile Sheet Handle */}
            <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-stone-300" />

            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-stone-300/80">
              <div>
                <h3
                  className={`text-3xl font-normal text-stone-950 tracking-tight ${playFair.className}`}
                >
                  Let&apos;s talk
                </h3>
                <p className="mt-1 text-[10px] font-mono uppercase tracking-[0.2em] text-stone-500">
                  Open to projects &amp; collaborations
                </p>
              </div>
              <button
                type="button"
                aria-label="Close contact sheet"
                onClick={onClose}
                className="hover-target hover-blob inline-flex h-9 w-9 items-center justify-center rounded-xl  border-stone-300  bg-stone-950 text-white  transition-colors md:cursor-none"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSendQuickMessage} className="mt-5 space-y-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm text-stone-950 placeholder:text-stone-400 focus:border-stone-950 focus:outline-none"
              />
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project or idea..."
                className="w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm text-stone-950 placeholder:text-stone-400 focus:border-stone-950 focus:outline-none resize-none"
              />
              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="hover-target inline-flex items-center gap-1.5 text-xs font-mono text-stone-500 hover:text-stone-950 transition-colors md:cursor-none"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-amber-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copied ? "Email copied" : "Copy email"}</span>
                </button>
                <button
                  type="submit"
                  className="hover-target hover-blob inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-stone-950 border border-stone-300  transition-colors md:cursor-none"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Open in Email</span>
                </button>
              </div>
            </form>

            {/* Bottom Minimal Social Icons */}
            <div className="mt-6 pt-5 border-t border-stone-300/70 flex items-center justify-center gap-6 text-stone-500">
              <a
                href="https://www.linkedin.com/search/results/all/?keywords=Agung%20Nurdiansyah"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover-target hover:text-stone-950 transition-colors md:cursor-none"
              >
                <FaLinkedinIn className="h-4 w-4" />
              </a>
              <a
                href="https://github.com/nurdiansyahagung10"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hover-target hover:text-stone-950 transition-colors md:cursor-none"
              >
                <SiGithub className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/i_yansea"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover-target hover:text-stone-950 transition-colors md:cursor-none"
              >
                <SiInstagram className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
