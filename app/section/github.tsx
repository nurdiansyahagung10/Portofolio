"use client";

import TextAnimate from "../components/textAnimate";
import RiseReveal from "../components/riseReveal";
import GithubDetail from "../components/githubDetail";
import { playFair } from "../lib/font";

export default function Github() {
  return (
    <section data-nav-theme="light" className="py-12 md:py-16 container mx-auto">
      <div className="grid md:flex md:px-0 px-6 lg:grid-cols-2 justify-between gap-6 md:gap-10 items-end">
        <div className="flex flex-col gap-2">
          <span className="text-sm text-stone-500">GitHub / activity</span>
          <div
            className={`xl:text-7xl lg:text-6xl md:text-5xl text-4xl md:max-w-full max-w-xl ${playFair.className}`}
          >
            <TextAnimate text="Consistent builds, one commit at a time." />
          </div>
        </div>

        <RiseReveal className="xl:w-150" delay={0.08}>
          <p className="text-stone-500 md:text-base text-sm">
            A timeline of continuous work and learning, documenting how ideas
            evolve into real projects through consistent iteration, problem
            solving, and hands-on development every day.
          </p>
        </RiseReveal>
      </div>
      <GithubDetail />
    </section>
  );
}
