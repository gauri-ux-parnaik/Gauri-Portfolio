"use client";

import { ArrowUpRight } from "lucide-react";
import { site, type PageId } from "@/lib/portfolio-data";
import { SocialLinks } from "./social";

export function Footer({
  onNavigate,
}: {
  onNavigate: (page: PageId) => void;
}) {
  return (
    <footer className="mt-auto border-t border-hairline/70 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-end gap-3 px-5 py-8 sm:px-8 sm:py-10">
        <button
          onClick={() => onNavigate("contact")}
          className="group inline-flex items-center gap-1.5 text-base font-semibold text-blue transition-colors hover:text-blue-dark sm:text-lg"
        >
          Get in Touch
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
        <SocialLinks socials={site.socials} size="sm" variant="blue" />
      </div>
    </footer>
  );
}
