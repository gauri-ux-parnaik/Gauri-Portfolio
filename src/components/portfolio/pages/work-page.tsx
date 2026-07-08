"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  projects,
  type Project,
  type PageId,
} from "@/lib/portfolio-data";
import { SectionLabel } from "../section-label";
import { Tag } from "../tag";
import { ImagePlaceholder } from "../image-placeholder";
import { cn } from "@/lib/utils";

const cardFade = {
  hidden: { opacity: 0, y: 22 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

function ProjectCard({
  project,
  index,
  featured = false,
}: {
  project: Project;
  index: number;
  featured?: boolean;
}) {
  return (
    <motion.article
      variants={cardFade}
      initial="hidden"
      animate="show"
      custom={index}
      className={cn(
        "group overflow-hidden rounded-2xl border border-hairline bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg",
        featured && "sm:rounded-3xl",
      )}
    >
      {/* Category banner */}
      <div className="flex items-center justify-between gap-3 border-b border-hairline/70 bg-cream/60 px-5 py-3 sm:px-7">
        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ink sm:text-sm">
          {project.category}
        </span>
        {featured ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-blue px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
            Featured
          </span>
        ) : null}
      </div>

      {/* Body: image + content */}
      <div
        className={cn(
          "grid gap-0 sm:grid-cols-2",
          featured && "sm:grid-cols-[1fr_1.1fr]",
        )}
      >
        {/* Thumbnail */}
        <div
          className={cn(
            "relative bg-cream",
            featured ? "min-h-[240px] sm:min-h-[300px]" : "min-h-[200px] sm:min-h-[230px]",
          )}
        >
          <ImagePlaceholder
            src={project.image}
            alt={`${project.title} — thumbnail`}
            shape="square"
            label={project.title}
            className="absolute inset-0 h-full w-full rounded-none"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center p-5 sm:p-7">
          <h3
            className={cn(
              "font-bold leading-snug tracking-tight text-ink",
              featured ? "text-xl sm:text-2xl" : "text-lg sm:text-xl",
            )}
          >
            {project.title}
          </h3>
          <p className="mt-2 text-sm font-medium text-ink-soft sm:text-base">
            {project.client}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function WorkPage({
  onNavigate,
}: {
  onNavigate: (page: PageId) => void;
}) {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      {/* Page title */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col gap-5"
      >
        <SectionLabel as="h1">My Work</SectionLabel>

        {featured ? (
          <div className="flex items-center justify-between gap-3 pt-2">
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft sm:text-base">
              Featured Work
              <ArrowUpRight className="h-4 w-4 text-blue" />
            </p>
          </div>
        ) : null}
      </motion.div>

      {/* Featured */}
      {featured ? (
        <div className="mt-6">
          <ProjectCard project={featured} index={0} featured />
        </div>
      ) : null}

      {/* Grid */}
      <div className="mt-10 grid gap-6 sm:gap-7">
        {rest.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i + 1} />
        ))}
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-16 flex flex-col items-start gap-4 rounded-3xl bg-cream px-7 py-10 sm:items-center sm:text-center"
      >
        <p className="max-w-xl text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          Want to see how these came together?
        </p>
        <p className="max-w-lg text-sm leading-relaxed text-ink-soft sm:text-base">
          Each project is grounded in research, empathy, and a clear design
          rationale. Let&apos;s talk about the thinking behind the work.
        </p>
        <button
          onClick={() => onNavigate("contact")}
          className="mt-1 inline-flex items-center gap-2 rounded-full bg-blue px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-dark sm:text-base"
        >
          Get in Touch
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </motion.div>
    </section>
  );
}
