import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { TIMELINE_DETAILS, getTimelineBySlug } from "@/app/data/details";
import { playFair } from "@/app/lib/font";
import CustomCursor from "@/app/components/cursor";
import SmoothScrollProvider from "@/app/components/smoothScrollProvider";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return TIMELINE_DETAILS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getTimelineBySlug(slug);
  if (!item) return { title: "Milestone Not Found — Agung Nurdiansyah" };

  return {
    title: `${item.title} (${item.year}) — Agung Nurdiansyah`,
    description: item.desc,
  };
}

export default async function TimelineDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = getTimelineBySlug(slug);
  if (!item) notFound();

  const currentIndex = TIMELINE_DETAILS.findIndex((t) => t.slug === item.slug);
  const nextItem =
    TIMELINE_DETAILS[(currentIndex + 1) % TIMELINE_DETAILS.length];
  const prevItem =
    TIMELINE_DETAILS[
      (currentIndex - 1 + TIMELINE_DETAILS.length) % TIMELINE_DETAILS.length
    ];

  const indexStr = String(currentIndex + 1).padStart(2, "0");
  const totalStr = String(TIMELINE_DETAILS.length).padStart(2, "0");

  return (
    <main className="min-h-screen bg-stone-950 text-stone-100">
      <CustomCursor />
      <SmoothScrollProvider />

      {/* Minimal Architectural Sticky Dark Top Bar */}
      <header className="sticky top-0 z-40 border-b border-stone-800/80 bg-stone-950/85 backdrop-blur-lg">
        <div className="container mx-auto px-6 md:px-0 h-16 flex items-center justify-between gap-4">
          <Link
            href="/?section=exp"
            className="group hover-target hover-blob inline-flex items-center gap-2 text-sm text-stone-400 hover:text-stone-100 transition-colors md:cursor-none"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Back to experience</span>
          </Link>

          <span className="hidden sm:inline-block font-mono text-xs text-stone-500 tracking-widest">
            {indexStr} / {totalStr}
          </span>

          <span className="font-mono text-xs text-amber-400">{item.year}</span>
        </div>
      </header>

      <article className="container mx-auto px-6 md:px-0 pt-14 md:pt-20 pb-20">
        {/* Editorial Hero Header matching main portfolio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8 flex flex-col gap-3">
            <span className="text-sm text-stone-400">
              Experience / {indexStr} · {item.category}
            </span>
            <h1
              className={`text-4xl sm:text-6xl xl:text-7xl font-normal tracking-[-0.025em] leading-[1.06] text-stone-100 ${playFair.className}`}
            >
              {item.title}
            </h1>
          </div>

          <p className="lg:col-span-4 text-sm md:text-base text-stone-400 leading-relaxed">
            {item.overview}
          </p>
        </div>

        {/* 4-Column Flat Architectural Metadata Strip */}
        <div className="mt-12 md:mt-16 grid grid-cols-2 lg:grid-cols-4 border-y border-stone-800">
          <div className="py-6 pe-4 border-b lg:border-b-0 border-e border-stone-800">
            <span className="block text-xs text-stone-500">Role</span>
            <span className="mt-1.5 block text-sm text-stone-100">
              {item.role}
            </span>
          </div>
          <div className="py-6 px-4 lg:border-e border-b lg:border-b-0 border-stone-800">
            <span className="block text-xs text-stone-500">Period</span>
            <span className="mt-1.5 block text-sm font-mono text-amber-400">
              {item.year}
            </span>
          </div>
          <div className="py-6 pe-4 lg:px-4 border-e border-stone-800">
            <span className="block text-xs text-stone-500">Location</span>
            <span className="mt-1.5 block text-sm text-stone-100">
              {item.location}
            </span>
          </div>
          <div className="py-6 ps-4">
            <span className="block text-xs text-stone-500">Focus</span>
            <span className="mt-1.5 block text-sm text-stone-200">
              {item.focus.join(" · ")}
            </span>
          </div>
        </div>

        {/* Hero Cover Visual */}
        <div className="mt-12 md:mt-16 relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-stone-800 bg-stone-900">
          <Image
            src={item.cover}
            alt={item.title}
            fill
            unoptimized
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-top"
          />
        </div>

        {/* Flat Swiss Layout: Contributions + Key Impact & Tools (Zero decorative icons/cards) */}
        <div className="mt-14 md:mt-20 grid grid-cols-1 lg:grid-cols-12 border-y border-stone-800">
          <div className="lg:col-span-7 py-10 lg:pe-12 border-b lg:border-b-0 lg:border-e border-stone-800">
            <span className="text-xs text-stone-500">01 / Contributions</span>
            <h2
              className={`mt-2 text-2xl sm:text-3xl text-stone-100 ${playFair.className}`}
            >
              What I built &amp; led
            </h2>
            <ul className="mt-6 divide-y divide-stone-800/80">
              {item.responsibilities.map((point, idx) => (
                <li
                  key={point}
                  className="py-3.5 first:pt-0 last:pb-0 flex items-baseline gap-4 text-sm sm:text-base text-stone-300 leading-relaxed"
                >
                  <span className="font-mono text-xs text-stone-500 shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 flex flex-col divide-y divide-stone-800">
            <div className="py-10 lg:ps-10">
              <span className="text-xs text-stone-500">
                02 / Key Impact &amp; Takeaways
              </span>
              <ul className="mt-5 space-y-4">
                {item.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="text-sm text-stone-300 leading-relaxed border-l border-stone-700 pl-4"
                  >
                    {outcome}
                  </li>
                ))}
              </ul>
            </div>

            <div className="py-10 lg:ps-10">
              <span className="text-xs text-stone-500">
                Tools &amp; Technologies
              </span>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2.5 text-xs text-stone-300">
                {item.tools.map((tool) => (
                  <span
                    key={tool}
                    className="border-b border-stone-700 uppercase pb-0.5"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Clean Visual Snapshots (No Captions) */}
        {item.gallery.length > 0 && (
          <div className="mt-14 md:mt-18 grid grid-cols-1 md:grid-cols-2 gap-6">
            {item.gallery.map((snap, idx) => (
              <div
                key={`${snap.src}-${idx}`}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-stone-800 bg-stone-900"
              >
                <Image
                  src={snap.src}
                  alt={item.title}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
            ))}
          </div>
        )}

        {/* Flat Architectural Previous / Next Milestone Bar */}
        <nav className="mt-16 md:mt-20 grid grid-cols-1 sm:grid-cols-2 border-y border-stone-800">
          <Link
            href={`/timeline/${prevItem.slug}`}
            className="group hover-target py-8 sm:pe-8 border-b sm:border-b-0 sm:border-e border-stone-800 transition-colors md:cursor-none"
          >
            <span className="text-xs text-stone-500">
              ← Previous Milestone · {prevItem.year}
            </span>
            <span
              className={`mt-2 block text-2xl sm:text-3xl text-stone-400 group-hover:text-stone-100 transition-colors ${playFair.className}`}
            >
              {prevItem.title}
            </span>
          </Link>

          <Link
            href={`/timeline/${nextItem.slug}`}
            className="group hover-target py-8 sm:ps-8 text-left sm:text-right transition-colors md:cursor-none"
          >
            <span className="text-xs text-stone-500">
              Next Milestone · {nextItem.year} →
            </span>
            <span
              className={`mt-2 block text-2xl sm:text-3xl text-stone-400 group-hover:text-stone-100 transition-colors ${playFair.className}`}
            >
              {nextItem.title}
            </span>
          </Link>
        </nav>
      </article>
    </main>
  );
}
