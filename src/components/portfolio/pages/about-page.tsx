"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { aboutContent, type PageId } from "@/lib/portfolio-data";
import { SectionLabel } from "../section-label";
import { ImagePlaceholder } from "../image-placeholder";
import { SocialLinks } from "../social";
import { site } from "@/lib/portfolio-data";

const fade = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function AboutPage({
  onNavigate,
}: {
  onNavigate: (page: PageId) => void;
}) {
  return (
    <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      {/* Hero: portrait + intro */}
      <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <motion.div
          variants={fade}
          initial="hidden"
          animate="show"
          custom={0}
          className="mx-auto w-full max-w-xs"
        >
          <ImagePlaceholder
            src="https://static.wixstatic.com/media/145e99_c378791147f4497d869e506a022a4af5~mv2.jpg/v1/fill/w_415,h_528,al_c,q_90/wiad_2025_136.jpg"
            alt="Portrait of Gauri"
            shape="square"
            label="About photo"
            className="aspect-square w-full"
          />
        </motion.div>

        <div>
          <motion.h1
            variants={fade}
            initial="hidden"
            animate="show"
            custom={1}
            className="text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl"
          >
            {aboutContent.greeting}
          </motion.h1>
          <motion.div
            variants={fade}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-5 space-y-4 text-base leading-relaxed text-ink-soft sm:text-lg"
          >
            {aboutContent.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </motion.div>
        </div>
      </div>

      {/* My Story */}
      <motion.div
        variants={fade}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        custom={0}
        className="mt-16 border-t border-hairline pt-12 sm:mt-20"
      >
        <SectionLabel as="h2">{aboutContent.storyHeadline}</SectionLabel>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft sm:text-xl">
          {aboutContent.storyTldr}
        </p>
      </motion.div>

      {/* Narrative sections */}
      <div className="mt-10 space-y-10 sm:space-y-12">
        {aboutContent.sections.map((s, i) => (
          <motion.div
            key={s.headline}
            variants={fade}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            custom={i}
            className="grid gap-2 sm:grid-cols-[220px_1fr] sm:gap-10"
          >
            <h3 className="text-lg font-bold tracking-tight text-ink sm:text-xl">
              <span className="text-blue">0{i + 1}.</span> {s.headline}
            </h3>
            <p className="text-base leading-relaxed text-ink-soft sm:text-lg">
              {s.body}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Contact CTA */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="mt-16 rounded-3xl bg-cream px-7 py-10 sm:mt-20 sm:px-12 sm:py-14"
      >
        <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          {aboutContent.ctaHeadline}
        </h2>
        <div className="mt-4 space-y-1 text-base leading-relaxed text-ink-soft sm:text-lg">
          {aboutContent.ctaBody.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="mt-7 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <button
            onClick={() => onNavigate("contact")}
            className="group inline-flex items-center gap-2 rounded-full bg-blue px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-dark sm:text-base"
          >
            Get in Touch
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          <SocialLinks socials={site.socials} size="md" variant="ink" />
        </div>
      </motion.div>
    </section>
  );
}
