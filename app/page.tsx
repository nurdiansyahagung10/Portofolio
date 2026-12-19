"use client";

import { useCallback, useState } from "react";
import { MotionConfig } from "framer-motion";
import Hero from "./components/hero";
import Navbar from "./components/navbar";
import SmoothScrollProvider from "./components/smoothScrollProvider";
import About from "./section/about";
import Github from "./section/github";
import Timeline from "./section/timeline";
import Project from "./section/project";
import Skill from "./section/skill";
import Stack from "./section/stack";
import Footer from "./section/footer";
import Preloader from "./components/preLoader";
import CustomCursor from "./components/cursor";
import ScrollProgress from "./components/scrollProgress";

export default function Home() {
  const [ready, setReady] = useState(false);
  const handlePreloaderFinish = useCallback(() => setReady(true), []);

  return (
    <MotionConfig reducedMotion="user">
      <main>
        <ScrollProgress />
        <CustomCursor />
        <SmoothScrollProvider />
        {!ready && <Preloader onFinish={handlePreloaderFinish} />}
        <Navbar />
        <Hero ready={ready} />
        <About />
        <Skill />
        <Project />
        <Github />
        <Stack />
        <Timeline />
        <Footer />
      </main>
    </MotionConfig>
  );
}
