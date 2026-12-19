import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Lock } from "lucide-react";
import { PROJECT_DETAILS, getProjectBySlug } from "@/app/data/details";
import { playFair } from "@/app/lib/font";
import CustomCursor from "@/app/components/cursor";
import SmoothScrollProvider from "@/app/components/smoothScrollProvider";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PROJECT_DETAILS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found — Agung Nurdiansyah" };

  return {
    title: `${project.title} — Agung Nurdiansyah`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = PROJECT_DETAILS.findIndex((p) => p.slug === project.slug);
  const nextProject =
    PROJECT_DETAILS[(currentIndex + 1) % PROJECT_DETAILS.length];
  const prevProject =
    PROJECT_DETAILS[
      (currentIndex - 1 + PROJECT_DETAILS.length) % PROJECT_DETAILS.length
    ];

  const indexStr = String(currentIndex + 1).padStart(2, "0");
  const totalStr = String(PROJECT_DETAILS.length).padStart(2, "0");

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
            <span>Back to projects</span>
          </Link>

          <span className="hidden sm:inline-block font-mono text-xs text-stone-500 tracking-widest">
            {indexStr} / {totalStr}
          </span>

          <div className="flex items-center gap-4 text-xs">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-target hover-blob inline-flex items-center gap-1 border-b border-stone-400 hover:border-stone-950 pb-0.5 text-stone-800 transition-colors md:cursor-none"
              >
                <span>Live</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-target hover-blob inline-flex items-center gap-1 rounded-full bg-stone-950 px-4 py-1.5 text-xs text-white hover:bg-stone-800 transition-colors md:cursor-none"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs text-stone-500">
                <Lock className="h-3.5 w-3.5" />
                <span>Private repo</span>
              </span>
            )}
          </div>
        </div>
      </header>

      <article className="container mx-auto px-6 md:px-0 pt-14 md:pt-20 pb-20">
        {/* Editorial Hero Header matching main portfolio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8 flex flex-col gap-3">
            <span className="text-sm text-stone-500">
              Project / {indexStr} · {project.year}
            </span>
            <h1
              className={`text-4xl sm:text-6xl xl:text-7xl font-normal tracking-[-0.025em] leading-[1.06] text-stone-950 ${playFair.className}`}
            >
              {project.title}
            </h1>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start gap-5">
            <p className="text-sm md:text-base text-stone-500 leading-relaxed">
              {project.summary}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-target hover-blob inline-flex items-center gap-1.5 rounded-full bg-stone-950 px-5 py-2.5 text-xs font-medium text-stone-100 hover:bg-stone-800 transition-colors md:cursor-none"
                >
                  <span>Check Live</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-stone-200/60 px-4 py-2 text-xs text-stone-500">
                  <span>No Live Preview</span>
                </span>
              )}

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-target inline-flex items-center gap-1 border-b border-stone-400 hover:border-stone-950 pb-0.5 text-xs text-stone-600 hover:text-stone-950 transition-colors md:cursor-none"
                >
                  <span>Repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* 4-Column Flat Architectural Metadata Strip */}
        <div className="mt-12 md:mt-16 grid grid-cols-2 lg:grid-cols-4 border-y border-stone-300">
          <div className="py-6 pe-4 border-b lg:border-b-0 border-e border-stone-300">
            <span className="block text-xs text-stone-500">Role</span>
            <span className="mt-1.5 block text-sm text-stone-900">
              {project.role}
            </span>
          </div>
          <div className="py-6 px-4 lg:border-e border-b lg:border-b-0 border-stone-300">
            <span className="block text-xs text-stone-500">Category</span>
            <span className="mt-1.5 block text-sm text-stone-900">
              {project.category}
            </span>
          </div>
          <div className="py-6 pe-4 lg:px-4 border-e border-stone-300">
            <span className="block text-xs text-stone-500">Year</span>
            <span className="mt-1.5 block text-sm tabular-nums text-stone-900">
              {project.year}
            </span>
          </div>
          <div className="py-6 ps-4">
            <span className="block text-xs text-stone-500">Source</span>
            <div className="mt-1.5 flex flex-wrap gap-3 text-sm">
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-target border-b border-stone-400 hover:border-stone-950 pb-0.5 transition-colors md:cursor-none"
                >
                  Repository ↗
                </a>
              ) : (
                <span className="text-stone-500">Private Repository</span>
              )}
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-target border-b border-stone-400 hover:border-stone-950 pb-0.5 transition-colors md:cursor-none"
                >
                  Check Live ↗
                </a>
              ) : (
                <span className="text-stone-400">No live preview</span>
              )}
            </div>
          </div>
        </div>

        {/* Hero Showcase Visual */}
        <div
          className="mt-12 md:mt-16 relative aspect-[2/1] w-full overflow-hidden rounded-2xl border border-stone-300"
          style={{ backgroundColor: project.bg }}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            unoptimized
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
        </div>

        {/* 3-Column Technical Snapshot Strip */}
        {project.metrics.length > 0 && (
          <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-3 border-y border-stone-300">
            {project.metrics.map((metric, idx) => (
              <div
                key={metric.label}
                className={`py-7 sm:py-9 ${
                  idx > 0 ? "border-t sm:border-t-0 sm:border-s border-stone-300 sm:ps-8" : ""
                } ${idx < project.metrics.length - 1 ? "sm:pe-8" : ""}`}
              >
                <span className="block text-xs text-stone-500">
                  {metric.label}
                </span>
                <span
                  className={`mt-2 block text-2xl sm:text-3xl text-stone-950 ${playFair.className}`}
                >
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Case Study Narrative: Flat Architectural 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-stone-300">
          <div className="py-10 lg:pe-12 border-b lg:border-b-0 lg:border-e border-stone-300">
            <span className="text-xs text-stone-500">01 / Challenge</span>
            <h2
              className={`mt-2 text-2xl sm:text-3xl text-stone-950 ${playFair.className}`}
            >
              Defining the real problem
            </h2>
            <p className="mt-4 text-sm sm:text-base text-stone-500 leading-relaxed">
              {project.challenge}
            </p>
          </div>

          <div className="py-10 lg:ps-12">
            <span className="text-xs text-stone-500">02 / Solution</span>
            <h2
              className={`mt-2 text-2xl sm:text-3xl text-stone-950 ${playFair.className}`}
            >
              Architecture &amp; execution
            </h2>
            <p className="mt-4 text-sm sm:text-base text-stone-500 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* 03 / System Architecture Breakdown */}
        {project.architecture.length > 0 && (
          <div className="py-10 md:py-12 border-b border-stone-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-4">
                <span className="text-xs text-stone-500">
                  03 / System Architecture
                </span>
                <h2
                  className={`mt-2 text-2xl sm:text-3xl text-stone-950 ${playFair.className}`}
                >
                  How the system fits together
                </h2>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                {project.architecture.map((step, idx) => (
                  <div
                    key={step}
                    className="border-t border-stone-300 pt-4 flex flex-col gap-2"
                  >
                    <span className="font-mono text-xs text-stone-400">
                      Layer 0{idx + 1}
                    </span>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Capabilities + Deliverables & Stack (Flat Swiss Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-stone-300">
          <div className="lg:col-span-7 py-10 lg:pe-12 border-b lg:border-b-0 lg:border-e border-stone-300">
            <span className="text-xs text-stone-500">04 / Key Highlights</span>
            <h2
              className={`mt-2 text-2xl sm:text-3xl text-stone-950 ${playFair.className}`}
            >
              What was built
            </h2>
            <ul className="mt-6 divide-y divide-stone-300/70">
              {project.highlights.map((item, idx) => (
                <li
                  key={item}
                  className="py-3.5 first:pt-0 last:pb-0 flex items-baseline gap-4 text-sm sm:text-base text-stone-600 leading-relaxed"
                >
                  <span className="font-mono text-xs text-stone-400 shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 flex flex-col divide-y divide-stone-300">
            <div className="py-10 lg:ps-10">
              <span className="text-xs text-stone-500">Deliverables</span>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
                {project.deliverables.map((d) => (
                  <span
                    key={d}
                    className="text-sm text-stone-900 border-t border-stone-300 pt-2.5"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>

            <div className="py-10 lg:ps-10">
              <span className="text-xs text-stone-500">Tech Stack</span>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2.5 text-xs text-stone-700">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border-b border-stone-300 uppercase pb-0.5"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Clean Borderless Visual Previews (No Captions) */}
        {project.gallery.length > 0 && (
          <div className="mt-14 md:mt-18 grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.gallery.map((item, idx) => (
              <div
                key={`${item.src}-${idx}`}
                className="relative aspect-[2/1] w-full overflow-hidden rounded-2xl border border-stone-300 bg-stone-200"
              >
                <Image
                  src={item.src}
                  alt={project.title}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}

        {/* Flat Architectural Previous / Next Project Bar */}
        <nav className="mt-16 md:mt-20 grid grid-cols-1 sm:grid-cols-2 border-y border-stone-300">
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group hover-target py-8 sm:pe-8 border-b sm:border-b-0 sm:border-e border-stone-300 transition-colors md:cursor-none"
          >
            <span className="text-xs text-stone-500">← Previous Project</span>
            <span
              className={`mt-2 block text-2xl sm:text-3xl text-stone-500 group-hover:text-stone-950 transition-colors ${playFair.className}`}
            >
              {prevProject.title}
            </span>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group hover-target py-8 sm:ps-8 text-left sm:text-right transition-colors md:cursor-none"
          >
            <span className="text-xs text-stone-500">Next Project →</span>
            <span
              className={`mt-2 block text-2xl sm:text-3xl text-stone-500 group-hover:text-stone-950 transition-colors ${playFair.className}`}
            >
              {nextProject.title}
            </span>
          </Link>
        </nav>
      </article>
    </main>
  );
}
