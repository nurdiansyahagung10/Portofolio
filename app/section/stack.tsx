"use client";

import { motion } from "framer-motion";
import TextAnimate from "../components/textAnimate";
import RiseReveal from "../components/riseReveal";
import { Chip, Package, Server, TableLayout } from "@boxicons/react";
import {
  SiCloudflare,
  SiCodeigniter,
  SiDjango,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFlutter,
  SiGit,
  SiGooglecloud,
  SiGrafana,
  SiGsap,
  SiHtml5,
  SiHuggingface,
  SiIcloud,
  SiJavascript,
  SiKeras,
  SiLaravel,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiOpencv,
  SiPandas,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiPytorch,
  SiReact,
  SiScikitlearn,
  SiServerless,
  SiStreamlit,
  SiSupabase,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
} from "react-icons/si";
import { playFair } from "../lib/font";

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: i * 0.08,
      ease: "easeOut" as const,
    },
  }),
};

function TechPill({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <motion.span
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 450, damping: 24 }}
      className="border-b border-stone-300 hover:border-stone-950 transition-colors text-xs uppercase flex gap-1 items-center pb-1"
    >
      {icon}
      <span>{label}</span>
    </motion.span>
  );
}

export default function Stack() {
  return (
    <section data-nav-theme="light" className="py-12 md:py-16 container mx-auto">
      <div className="grid md:flex lg:grid-cols-2 md:px-0 px-6 justify-between gap-6 md:gap-10 items-end">
        <div className="flex flex-col gap-2">
          <span className="text-sm text-stone-500">Stack / capabilities</span>

          <div
            className={`xl:text-7xl lg:text-6xl md:text-5xl text-4xl md:max-w-full max-w-xl ${playFair.className}`}
          >
            <TextAnimate text="The foundation behind every product I build." />
          </div>
        </div>
        <RiseReveal className="lg:w-150" delay={0.08}>
          <p className="text-stone-500 md:text-base text-sm">
            A combination of development, design, and system thinking used to
            transform ideas into scalable digital products, focusing on
            performance, usability, and real-world problem solving.
          </p>
        </RiseReveal>
      </div>

      <div className="mt-12 md:mt-14 flex flex-col border-y border-stone-300 overflow-hidden">
        <div className="grid md:grid-cols-2 grid-cols-1">
          <motion.div
            custom={0}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex md:order-1 order-2 border-t md:border-t-0 md:border-e px-6 flex-col md:pe-6 border-stone-300"
          >
            <div className="flex py-6 border-b border-stone-300 items-start justify-between">
              <div className="flex flex-col gap-3">
                <span className="text-xs text-stone-500">Module 02</span>
                <span className="xl:text-3xl text-2xl">AI &amp; ML</span>
              </div>
              <div className="border rounded-lg bg-stone-200 flex items-center justify-center border-stone-300 w-12 h-12">
                <Chip />
              </div>
            </div>

            <p className="py-6 text-stone-500">
              Training, evaluating, and deploying applied machine learning and
              computer vision models that turn raw data into practical,
              reliable product features.
            </p>

            <div className="pb-6 pt-3 flex gap-3 flex-wrap">
              <TechPill icon={<SiPython />} label="Python" />
              <TechPill icon={<SiTensorflow />} label="TensorFlow" />
              <TechPill icon={<SiPytorch />} label="PyTorch" />
              <TechPill icon={<SiKeras />} label="Keras" />
              <TechPill icon={<SiScikitlearn />} label="Scikit-Learn" />
              <TechPill icon={<SiOpencv />} label="OpenCV" />
              <TechPill icon={<SiStreamlit />} label="Streamlit" />
              <TechPill icon={<SiNumpy />} label="NumPy" />
              <TechPill icon={<SiPandas />} label="Pandas" />
              <TechPill icon={<SiHuggingface />} label="HuggingFace" />
            </div>
          </motion.div>

          <motion.div
            custom={1}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col md:order-2 order-1 md:ps-6 px-6"
          >
            <div className="flex py-6 border-b border-stone-300 items-start justify-between">
              <div className="flex flex-col gap-3">
                <span className="text-xs text-stone-500">Module 01</span>
                <span className="xl:text-3xl text-2xl">
                  Frontend Development
                </span>
              </div>
              <div className="border rounded-lg bg-stone-200 flex items-center justify-center border-stone-300 w-12 h-12">
                <TableLayout />
              </div>
            </div>

            <p className="py-6 text-stone-500">
              Building responsive and interactive user interfaces with a focus
              on clarity, performance, and seamless user experience across
              modern web applications.
            </p>

            <div className="pb-6 pt-3 flex gap-3 flex-wrap">
              <TechPill icon={<SiNextdotjs />} label="Next.js" />
              <TechPill icon={<SiReact />} label="React" />
              <TechPill icon={<SiTypescript />} label="TypeScript" />
              <TechPill icon={<SiJavascript />} label="JS" />
              <TechPill icon={<SiPython />} label="Python" />
              <TechPill icon={<SiExpress />} label="ExpressJs" />
              <TechPill icon={<SiHtml5 />} label="HTML / CSS" />
              <TechPill icon={<SiTailwindcss />} label="Tailwind" />
              <TechPill icon={<SiFlutter />} label="Flutter" />
              <TechPill icon={<SiGsap />} label="GSAP" />
            </div>
          </motion.div>
        </div>

        <div className="grid border-t border-stone-300 md:grid-cols-2 grid-cols-1">
          <motion.div
            custom={2}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col md:pe-6 px-6 md:border-e border-stone-300"
          >
            <div className="flex py-6 border-b border-stone-300 items-start justify-between">
              <div className="flex flex-col gap-3">
                <span className="text-xs text-stone-500">Module 03</span>
                <span className="xl:text-3xl text-2xl">
                  System &amp; Backend
                </span>
              </div>
              <div className="border rounded-lg bg-stone-200 flex items-center justify-center border-stone-300 w-12 h-12">
                <Server />
              </div>
            </div>

            <p className="py-6 text-stone-500">
              Structuring APIs, databases, and services that are scalable,
              efficient, and built to handle real-world complexity.
            </p>

            <div className="pb-6 pt-3 flex gap-3 flex-wrap">
              <TechPill icon={<SiLaravel />} label="Laravel" />
              <TechPill icon={<SiDjango />} label="Django" />
              <TechPill icon={<SiPhp />} label="PHP" />
              <TechPill icon={<SiPython />} label="Python" />
              <TechPill icon={<SiExpress />} label="ExpressJs" />
              <TechPill icon={<SiCodeigniter />} label="CodeIgniter" />
              <TechPill icon={<SiNodedotjs />} label="Node.js" />
              <TechPill icon={<SiSupabase />} label="Supabase" />
              <TechPill icon={<SiFastapi />} label="FastAPI" />
              <TechPill icon={<SiPostman />} label="Postman" />
              <TechPill icon={<SiMongodb />} label="MongoDB" />
              <TechPill icon={<SiMysql />} label="MySQL" />
              <TechPill icon={<SiPostgresql />} label="PostgreSQL" />
            </div>
          </motion.div>

          <motion.div
            custom={3}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col md:border-0 border-t border-stone-300 md:ps-6 px-6"
          >
            <div className="flex py-6 border-b border-stone-300 items-start justify-between">
              <div className="flex flex-col gap-3">
                <span className="text-xs text-stone-500">Module 04</span>
                <span className="xl:text-3xl text-2xl">
                  Product &amp; Delivery
                </span>
              </div>
              <div className="border rounded-lg bg-stone-200 flex items-center justify-center border-stone-300 w-12 h-12">
                <Package />
              </div>
            </div>

            <p className="py-6 text-stone-500">
              Transforming ideas into complete digital products, from concept
              and design to development, optimization, and deployment.
            </p>

            <div className="pb-6 pt-3 flex gap-3 flex-wrap">
              <TechPill icon={<SiDocker />} label="Docker" />
              <TechPill icon={<SiGit />} label="Git" />
              <TechPill icon={<SiLinux />} label="Linux" />
              <TechPill icon={<SiCloudflare />} label="Cloudflare" />
              <TechPill icon={<SiGooglecloud />} label="Google Cloud" />
              <TechPill icon={<SiGrafana />} label="Grafana" />
              <TechPill icon={<SiServerless />} label="VPS" />
              <TechPill icon={<SiIcloud />} label="Amazon Web Service" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
