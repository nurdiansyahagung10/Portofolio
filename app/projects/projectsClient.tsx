"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import {
  ALL_PROJECTS,
  type ArchiveProjectCategory,
} from "@/app/data/details";
import { playFair } from "@/app/lib/font";
import { smoothScrollTo } from "@/app/lib/smoothScroll";

const CATEGORIES: ArchiveProjectCategory[] = [
  "All",
  "Fullstack",
  "AI & Systems",
  "Frontend & Tools",
];

const ITEMS_PER_PAGE = 6;

type ViewMode = "index" | "gallery";

export default function ProjectsArchiveClient() {
  const [activeCategory, setActiveCategory] =
    useState<ArchiveProjectCategory>("All");
  const [viewMode, setViewMode] = useState<ViewMode>("index");
  const [currentPage, setCurrentPage] = useState(1);
  const [hoveredId, setHoveredId] = useState<string>(ALL_PROJECTS[0].id);

  const filtered =
    activeCategory === "All"
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((p) => p.category === activeCategory);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginated = filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const activePreview =
    paginated.find((p) => p.id === hoveredId) ??
    paginated[0] ??
    ALL_PROJECTS[0];

  const handleCategoryChange = (category: ArchiveProjectCategory) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    const next = Math.min(Math.max(1, page), totalPages);
    if (next === safePage) return;
    setCurrentPage(next);
    const nextFirst = filtered[(next - 1) * ITEMS_PER_PAGE];
    if (nextFirst) setHoveredId(nextFirst.id);
    smoothScrollTo(0, { duration: 0.75 });
  };

  return (
    <>
      {/* Minimal Architectural Filter + Index/Gallery View Switcher */}
      <div className="mt-10 md:mt-14 flex flex-wrap items-center justify-between gap-6 border-b border-stone-300 pb-4">
        <div className="flex flex-wrap items-center gap-6">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === "All"
                ? ALL_PROJECTS.length
                : ALL_PROJECTS.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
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
                    layoutId="projects-filter-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-stone-950"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Minimal Editorial View Toggle */}
        <div className="flex items-center gap-4 text-xs font-mono uppercase tracking-[0.14em]">
          <button
            type="button"
            onClick={() => setViewMode("index")}
            className={`hover-target pb-0.5 transition-colors md:cursor-none ${
              viewMode === "index"
                ? "text-stone-950 border-b border-stone-950"
                : "text-stone-400 hover:text-stone-950"
            }`}
          >
            Index
          </button>
          <span className="text-stone-300">/</span>
          <button
            type="button"
            onClick={() => setViewMode("gallery")}
            className={`hover-target pb-0.5 transition-colors md:cursor-none ${
              viewMode === "gallery"
                ? "text-stone-950 border-b border-stone-950"
                : "text-stone-400 hover:text-stone-950"
            }`}
          >
            Gallery
          </button>
        </div>
      </div>

      {/* MODE 1: Interactive Editorial Split Lookbook (Index + Sticky Live Preview Stage) */}
      {viewMode === "index" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-stone-300">
          {/* Left 7 Columns: Interactive Numbered Index */}
          <div className="lg:col-span-7 divide-y divide-stone-300 lg:border-e border-stone-300">
            {paginated.map((project, index) => {
              const globalNumber = startIndex + index + 1;
              const isSelected = activePreview.id === project.id;

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(index * 0.035, 0.24),
                    ease: "easeOut",
                  }}
                  onMouseEnter={() => setHoveredId(project.id)}
                  className={`group py-6 md:py-7 lg:pe-8 transition-colors duration-300 ${
                    isSelected ? "bg-stone-200/45 lg:bg-transparent" : ""
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-mono text-xs shrink-0 transition-colors ${
                          isSelected ? "text-stone-950" : "text-stone-400"
                        }`}
                      >
                        {String(globalNumber).padStart(2, "0")}
                      </span>

                      <div className="min-w-0">
                        {project.slug ? (
                          <Link
                            href={`/projects/${project.slug}`}
                            className={`hover-target block text-2xl sm:text-3xl font-normal tracking-[-0.02em] transition-all duration-300 md:cursor-none ${
                              playFair.className
                            } ${
                              isSelected
                                ? "text-stone-950 lg:translate-x-2"
                                : "text-stone-500 hover:text-stone-950"
                            }`}
                          >
                            {project.title}
                          </Link>
                        ) : (
                          <a
                            href={project.liveUrl || project.repoUrl || "#"}
                            target={
                              project.liveUrl || project.repoUrl
                                ? "_blank"
                                : undefined
                            }
                            rel={
                              project.liveUrl || project.repoUrl
                                ? "noopener noreferrer"
                                : undefined
                            }
                            onClick={(e) => {
                              if (!project.liveUrl && !project.repoUrl) {
                                e.preventDefault();
                                setHoveredId(project.id);
                              }
                            }}
                            className={`hover-target block text-2xl sm:text-3xl font-normal tracking-[-0.02em] transition-all duration-300 md:cursor-none ${
                              playFair.className
                            } ${
                              isSelected
                                ? "text-stone-950 lg:translate-x-2"
                                : "text-stone-500 hover:text-stone-950"
                            }`}
                          >
                            {project.title}
                          </a>
                        )}

                        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-500">
                          <span>{project.role}</span>
                          <span className="text-stone-300">·</span>
                          <span className="font-mono">{project.year}</span>
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0 flex items-center gap-3 text-xs">
                      {project.slug && (
                        <Link
                          href={`/projects/${project.slug}`}
                          className="hover-target text-stone-500 hover:text-stone-950 border-b border-stone-400 hover:border-stone-950 pb-0.5 transition-colors md:cursor-none"
                        >
                          Case →
                        </Link>
                      )}
                      {!project.slug && (project.liveUrl || project.repoUrl) && (
                        <a
                          href={project.liveUrl || project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover-target inline-flex items-center gap-0.5 text-stone-500 hover:text-stone-950 border-b border-stone-400 hover:border-stone-950 pb-0.5 transition-colors md:cursor-none"
                        >
                          <span>{project.liveUrl ? "Live" : "GitHub"}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.isPrivate && !project.slug && (
                        <span className="inline-flex items-center gap-1 text-stone-400 font-mono text-[11px]">
                          <Lock className="h-3 w-3" />
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Mobile-only summary & stack */}
                  <div className="lg:hidden pl-8 mt-3">
                    <p className="text-xs text-stone-500 leading-relaxed">
                      {project.summary}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-stone-500">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="border-b border-stone-300 uppercase pb-0.5"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right 5 Columns: Sticky Editorial Preview Stage (Desktop) */}
          <div className="hidden lg:block lg:col-span-5 lg:ps-10 py-8">
            <div className="sticky top-24">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePreview.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="flex flex-col"
                >
                  <div className="flex items-center justify-between text-xs text-stone-500 pb-3">
                    <span>{activePreview.category}</span>
                    <span className="font-mono">{activePreview.year}</span>
                  </div>

                  <div
                    className="relative aspect-[2/1] w-full overflow-hidden rounded-2xl border border-stone-300"
                    style={{ backgroundColor: activePreview.bg }}
                  >
                    <Image
                      src={activePreview.image}
                      alt={activePreview.title}
                      fill
                      unoptimized
                      sizes="520px"
                      className="object-cover"
                    />
                  </div>

                  <h3
                    className={`mt-6 text-3xl font-normal tracking-[-0.02em] text-stone-950 ${playFair.className}`}
                  >
                    {activePreview.title}
                  </h3>

                  <p className="mt-3 text-sm text-stone-600 leading-relaxed">
                    {activePreview.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-x-3.5 gap-y-2 text-[11px] text-stone-600">
                    {activePreview.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border-b border-stone-300 uppercase pb-0.5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 pt-5 border-t border-stone-300 flex flex-wrap items-center gap-5 text-xs">
                    {activePreview.slug && (
                      <Link
                        href={`/projects/${activePreview.slug}`}
                        className="hover-target hover-blob rounded-full bg-stone-950 px-5 py-2 text-white hover:bg-stone-800 transition-colors md:cursor-none"
                      >
                        Read Case Study →
                      </Link>
                    )}
                    {activePreview.liveUrl && (
                      <a
                        href={activePreview.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover-target inline-flex items-center gap-1 border-b border-stone-400 hover:border-stone-950 pb-0.5 text-stone-600 hover:text-stone-950 transition-colors md:cursor-none"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {activePreview.repoUrl ? (
                      <a
                        href={activePreview.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover-target inline-flex items-center gap-1 border-b border-stone-400 hover:border-stone-950 pb-0.5 text-stone-600 hover:text-stone-950 transition-colors md:cursor-none"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      activePreview.isPrivate && (
                        <span className="inline-flex items-center gap-1.5 text-stone-500 font-mono">
                          <Lock className="h-3.5 w-3.5" />
                          <span>Private Repository</span>
                        </span>
                      )
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      ) : (
        /* MODE 2: Asymmetric Editorial Gallery Grid */
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {paginated.map((project, index) => {
            const globalNumber = startIndex + index + 1;
            const destination = project.slug
              ? `/projects/${project.slug}`
              : project.liveUrl || project.repoUrl;
            const isExternal = !project.slug && Boolean(destination);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.05, 0.3),
                  ease: "easeOut",
                }}
                className={`group flex flex-col ${
                  index % 2 === 1 ? "md:mt-14" : ""
                }`}
              >
                <div
                  className="relative aspect-[2/1] w-full overflow-hidden rounded-2xl border border-stone-300"
                  style={{ backgroundColor: project.bg }}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="mt-4 pt-4 border-t border-stone-300 flex items-baseline justify-between gap-4">
                  <div className="min-w-0">
                    <span className="text-xs font-mono text-stone-400">
                      {String(globalNumber).padStart(2, "0")} · {project.year}
                    </span>
                    {project.slug ? (
                      <Link
                        href={`/projects/${project.slug}`}
                        className={`hover-target mt-1 block text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-stone-600 group-hover:text-stone-950 transition-colors md:cursor-none ${playFair.className}`}
                      >
                        {project.title}
                      </Link>
                    ) : isExternal && destination ? (
                      <a
                        href={destination}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`hover-target mt-1 block text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-stone-600 group-hover:text-stone-950 transition-colors md:cursor-none ${playFair.className}`}
                      >
                        {project.title}
                      </a>
                    ) : (
                      <h3
                        className={`mt-1 text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-stone-950 ${playFair.className}`}
                      >
                        {project.title}
                      </h3>
                    )}
                    <p className="mt-1.5 text-sm text-stone-500 line-clamp-2">
                      {project.summary}
                    </p>
                  </div>

                  {project.slug ? (
                    <Link
                      href={`/projects/${project.slug}`}
                      className="hover-target shrink-0 text-xs text-stone-500 hover:text-stone-950 border-b border-stone-400 hover:border-stone-950 pb-0.5 transition-colors md:cursor-none"
                    >
                      Detail →
                    </Link>
                  ) : project.isPrivate ? (
                    <span className="shrink-0 inline-flex items-center gap-1 text-xs font-mono text-stone-400">
                      <Lock className="h-3 w-3" />
                      <span>Private</span>
                    </span>
                  ) : null}
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Minimal Architectural Pagination Bar */}
      {totalPages > 1 && (
        <nav
          aria-label="Projects pagination"
          className="mt-12 pt-6 border-t border-stone-300 flex flex-wrap items-center justify-between gap-4"
        >
          <span className="font-mono text-xs text-stone-500">
            Showing {String(startIndex + 1).padStart(2, "0")}–
            {String(Math.min(startIndex + ITEMS_PER_PAGE, filtered.length)).padStart(2, "0")}{" "}
            of {String(filtered.length).padStart(2, "0")}
          </span>

          <div className="flex items-center gap-5 text-sm">
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => handlePageChange(safePage - 1)}
              className="hover-target text-stone-500 hover:text-stone-950 disabled:opacity-30 disabled:pointer-events-none transition-colors md:cursor-none"
            >
              ← Prev
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => {
                  const isCurrent = page === safePage;
                  return (
                    <button
                      key={page}
                      type="button"
                      aria-current={isCurrent ? "page" : undefined}
                      onClick={() => handlePageChange(page)}
                      className={`hover-target w-8 h-8 rounded-full font-mono text-xs transition-colors md:cursor-none ${
                        isCurrent
                          ? "bg-stone-950 text-stone-100"
                          : "text-stone-500 hover:text-stone-950 hover:bg-stone-200/70"
                      }`}
                    >
                      {String(page).padStart(2, "0")}
                    </button>
                  );
                }
              )}
            </div>

            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => handlePageChange(safePage + 1)}
              className="hover-target text-stone-500 hover:text-stone-950 disabled:opacity-30 disabled:pointer-events-none transition-colors md:cursor-none"
            >
              Next →
            </button>
          </div>
        </nav>
      )}
    </>
  );
}
