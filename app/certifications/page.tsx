import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { VISIBLE_CERTIFICATIONS } from "@/app/data/details";
import { playFair } from "@/app/lib/font";
import CustomCursor from "@/app/components/cursor";
import SmoothScrollProvider from "@/app/components/smoothScrollProvider";
import CertificationsArchiveClient from "./certificationsClient";

export const metadata: Metadata = {
  title: "All Certifications — Agung Nurdiansyah",
  description:
    "Verified software engineering certifications, cloud credentials, internship completions, and competition awards of Agung Nurdiansyah.",
};

export default function AllCertificationsPage() {
  return (
    <main className="min-h-screen bg-stone-100 text-stone-950">
      <CustomCursor />
      <SmoothScrollProvider />

      {/* Minimal Architectural Sticky Top Bar */}
      <header className="sticky top-0 z-40 border-b border-stone-300/80 bg-stone-100/85 backdrop-blur-lg">
        <div className="container mx-auto px-6 md:px-0 h-16 flex items-center justify-between gap-4">
          <Link
            href="/?section=certifications"
            className="group hover-target hover-blob inline-flex items-center gap-2 text-sm text-stone-600 hover:text-stone-950 transition-colors md:cursor-none"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Back to portfolio</span>
          </Link>

          <span className="hidden sm:inline-block font-mono text-xs text-stone-500 tracking-widest">
            {String(VISIBLE_CERTIFICATIONS.length).padStart(2, "0")} CREDENTIALS
          </span>

          <Link
            href="/projects"
            className="hover-target hover-blob text-xs text-stone-500 hover:text-stone-950 border-b border-stone-400 hover:border-stone-950 pb-0.5 transition-colors md:cursor-none"
          >
            All Projects →
          </Link>
        </div>
      </header>

      <section className="container mx-auto px-6 md:px-0 pt-14 md:pt-20 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8 flex flex-col gap-3">
            <span className="text-sm text-stone-500">
              Archive / certifications
            </span>
            <h1
              className={`text-4xl sm:text-6xl xl:text-7xl font-normal tracking-[-0.025em] leading-[1.06] text-stone-950 ${playFair.className}`}
            >
              Certifications &amp; Awards.
            </h1>
          </div>

          <p className="lg:col-span-4 text-sm md:text-base text-stone-500 leading-relaxed">
            National competency certifications, cloud &amp; backend credentials,
            industry internship records, and city-level student competition
            honors.
          </p>
        </div>

        <CertificationsArchiveClient />
      </section>
    </main>
  );
}
