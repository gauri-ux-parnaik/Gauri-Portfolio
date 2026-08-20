"use client";

import { site, type PageId } from "@/lib/portfolio-data";
import { SocialLinks } from "./social";

export function Footer({
  onNavigate,
}: {
  onNavigate: (page: PageId) => void;
}) {
  return (
    <footer className="wix-footer">
      <div className="wix-footer-inner">
        <button
          onClick={() => onNavigate("contact")}
          className="wix-footer-link"
        >
          Get in Touch
        </button>
        <SocialLinks socials={site.socials} size="sm" variant="blue" />
      </div>
    </footer>
  );
}
