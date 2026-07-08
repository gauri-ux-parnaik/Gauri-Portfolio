"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { site, type PageId } from "@/lib/portfolio-data";
import { ImagePlaceholder } from "../image-placeholder";
import { SocialLinks } from "../social";
import { cn } from "@/lib/utils";

const fade = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function HomePage({
  onNavigate,
}: {
  onNavigate: (page: PageId) => void;
}) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-16 lg:py-20">
      <div className="grid items-stretch gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        {/* Profile card */}
        <motion.div
          variants={fade}
          initial="hidden"
          animate="show"
          custom={0}
          className="flex flex-col items-center rounded-[28px] bg-cream px-7 py-10 text-center sm:px-10 sm:py-12"
        >
          <ImagePlaceholder
            src="/images/profile.jpg"
            alt="Portrait of Gauri"
            shape="circle"
            label="Profile photo"
            className="h-36 w-36 sm:h-44 sm:w-44"
          />

          <h1 className="mt-6 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            I&apos;m {site.name}
          </h1>
          <span
            aria-hidden="true"
            className="mt-3 h-0.5 w-10 rounded-full bg-blue"
          />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft sm:text-base">
            {site.tagline}
          </p>

          <SocialLinks
            socials={site.socials}
            size="md"
            className="mt-7"
            variant="ink"
          />
        </motion.div>

        {/* Intro */}
        <div className="flex flex-col justify-center">
          <motion.p
            variants={fade}
            initial="hidden"
            animate="show"
            custom={1}
            className="text-2xl font-medium tracking-tight text-ink-soft sm:text-3xl"
          >
            {site.heroIntro}
          </motion.p>

          <motion.h2
            variants={fade}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-2 text-5xl font-extrabold leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl"
          >
            {site.heroLine}
          </motion.h2>

          <motion.p
            variants={fade}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft sm:text-xl"
          >
            {site.heroSub}
          </motion.p>

          <motion.div
            variants={fade}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4"
          >
            <button
              onClick={() => onNavigate("work")}
              className={cn(
                "group inline-flex items-center justify-center gap-2 rounded-full bg-blue px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-dark hover:shadow-md sm:text-base",
              )}
            >
              My Work
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
            <button
              onClick={() => onNavigate("about")}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-transparent px-7 py-3.5 text-sm font-semibold text-ink transition-all duration-200 hover:border-ink/40 hover:bg-cream sm:text-base"
            >
              About Me
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
