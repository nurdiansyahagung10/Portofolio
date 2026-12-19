import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ALL_PROJECTS } from "@/app/data/details";
import { playFair } from "@/app/lib/font";
import CustomCursor from "@/app/components/cursor";
import SmoothScrollProvider from "@/app/components/smoothScrollProvider";
import ProjectsArchiveClient from "./projectsClient";

export const metadata: Metadata = {
  title: "All Projects — Agung Nurdiansyah",
  description:
    "Complete archive of fullstack web platforms, AI/ML pipelines, browser extensions, and systems built by Agung Nurdiansyah.",
};

export default function AllProjectsPage() {
  return (
    <main className="min-h-screen bg-stone-100 text-stone-950">
      <CustomCursor />
      <SmoothScrollProvider />

      {/* Minimal Architectural Sticky Top Bar */}
      <header className="sticky top-0 z-40 border-b border-stone-300/80 bg-stone-100/85 backdrop-blur-lg">
        <div className="container mx-auto px-6 md:px-0 h-16 flex items-center justify-between gap-4">
          <Link
            href="/?section=work"
            className="group hover-target hover-blob inline-flex items-center gap-2 text-sm text-stone-600 hover:text-stone-950 transition-colors md:cursor-none"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Back to portfolio</span>
          </Link>

          <span className="hidden sm:inline-block font-mono text-xs text-stone-500 tracking-widest">
            {String(ALL_PROJECTS.length).padStart(2, "0")} PROJECTS · 48+ REPOS
          </span>

          <a
            href="https://github.com/nurdiansyahagung10"
            target="_blank"
            rel="noopener noreferrer"
            className="hover-target hover-blob inline-flex items-center gap-1 rounded-full bg-stone-950 px-4 py-1.5 text-xs text-white hover:bg-stone-800 transition-colors md:cursor-none"
          >
            <span>GitHub Profile</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      <section className="container mx-auto px-6 md:px-0 pt-14 md:pt-20 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8 flex flex-col gap-3">
            <span className="text-sm text-stone-500">Archive / projects</span>
            <h1
              className={`text-4xl sm:text-6xl xl:text-7xl font-normal tracking-[-0.025em] leading-[1.06] text-stone-950 ${playFair.className}`}
            >
              All Projects.
            </h1>
          </div>

          <p className="lg:col-span-4 text-sm md:text-base text-stone-500 leading-relaxed">
            A curated archive spanning WebGL creative tools, AI/ML services,
            fintech ledgers, multi-branch ERPs, and developer utilities built
            between 2024 and 2026.
          </p>
        </div>

        <ProjectsArchiveClient />
      </section>
    </main>
  );
}
