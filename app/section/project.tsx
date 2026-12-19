"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import TextAnimate from "../components/textAnimate";
import { ArrowRightStroke } from "@boxicons/react";
import { playFair } from "../lib/font";
import ParallaxHover from "../components/paralaxHover";

const SELECTED_PROJECTS = [
  {
    title: "Diabetes risk prediction app",
    description:
      "A health screening app that estimates diabetes risk from patient indicators and presents quick, easy-to-understand results to support earlier preventive decisions.",
    stack: ["PYTHON", "PANDAS", "SCIKIT-LEARN"],
    year: "2025",
    image:
      "https://cdn.dribbble.com/userupload/45607567/file/still-bced1a61d5b245ca788bffb7b59c1c18.png?format=webp&resize=800x600&vertical=center",
    alt: "Diabetes risk prediction app preview",
  },
  {
    title: "Diabetes risk prediction app",
    description:
      "A health screening app that estimates diabetes risk from patient indicators and presents quick, easy-to-understand results to support earlier preventive decisions.",
    stack: ["PYTHON", "PANDAS", "SCIKIT-LEARN"],
    year: "2025",
    image:
      "https://cdn.dribbble.com/userupload/45607567/file/still-bced1a61d5b245ca788bffb7b59c1c18.png?format=webp&resize=800x600&vertical=center",
    alt: "Diabetes risk prediction app preview",
  },
];

export default function Project() {
  return (
    <section
      id="work"
      data-nav-theme="light"
      className="mt-10 pt-20 container mx-auto"
    >
      <div className="grid md:flex lg:grid-cols-2 md:px-0 px-6 justify-between gap-5 items-end">
        <div className="flex flex-col">
          <span className="text-sm">Selected / projects</span>
          <div
            className={`xl:text-7xl lg:text-6xl md:text-5xl text-4xl md:max-w-full max-w-xl ${playFair.className}`}
          >
            <TextAnimate text="Projects built with purpose and clarity." />
          </div>
        </div>

        <div className="xl:w-150">
          <p className="text-stone-500 md:text-base text-sm">
            A collection of projects where ideas are turned into functional
            digital products, combining thoughtful problem solving, clean
            design, and scalable development to create meaningful user
            experiences.
          </p>
        </div>
      </div>

      <div className="mt-18 overflow-hidden border-y border-stone-300">
        {SELECTED_PROJECTS.map((project, index) => (
          <motion.a
            key={index}
            href="https://github.com/nurdiansyahagung10"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              delay: index * 0.08,
              ease: "easeOut",
            }}
            data-cursor-text="View"
            className={`w-full hover-target hover-blob flex md:flex-row flex-col group transition-colors duration-300 hover:bg-stone-200/60 ${
              index > 0 ? "border-t border-stone-300 pt-3" : ""
            }`}
          >
            <div className="flex w-full md:flex-row flex-col">
              <div className="flex flex-col">
                {index === 0 && (
                  <span className="py-4 text-xs border-b px-4 border-stone-300">
                    PROJECTS
                  </span>
                )}
                <div className="py-6 px-4">
                  <div className="relative aspect-[4/3] w-full lg:w-50 overflow-hidden rounded-lg bg-stone-200">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      unoptimized
                      sizes="(max-width: 1024px) 100vw, 200px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col md:w-130 text-start">
                {index === 0 && (
                  <span className="py-4 text-xs lg:block hidden border-b px-4 border-stone-300">
                    DETAILS
                  </span>
                )}
                <div className="flex lg:py-6 md:pb-6 pb-3 px-4 flex-col gap-3">
                  <span className="text-2xl">{project.title}</span>
                  <span className="text-stone-500 text-sm">
                    {project.description}
                  </span>
                </div>
              </div>
            </div>

            <div className="w-full flex flex-col text-start">
              {index === 0 && (
                <span className="py-4 text-xs border-b px-4 md:block hidden border-stone-300">
                  STACK
                </span>
              )}
              <div className="flex md:py-6 flex-wrap text-xs px-4 items-center gap-3">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-stone-300 bg-stone-100/70 group-hover:border-stone-500 transition-colors p-1 px-2"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="w-full flex flex-col text-center md:max-w-20">
              {index === 0 && (
                <span className="py-4 text-xs border-b px-4 border-stone-300 md:block hidden">
                  YEAR
                </span>
              )}
              <div className="flex py-6 px-4 flex-col items-center gap-3">
                <div className="w-full flex items-center justify-between md:justify-center gap-6 md:flex-col flex-row">
                  <span className="text-xs font-mono">{project.year}</span>
                  <ParallaxHover>
                    <div className="w-10 h-10 flex items-center group-hover:bg-stone-950 group-hover:border-stone-950 transition duration-300 justify-center border rounded-full border-stone-300">
                      <ArrowRightStroke className="-rotate-45 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition duration-300 text-black group-hover:text-white" />
                    </div>
                  </ParallaxHover>
                </div>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
