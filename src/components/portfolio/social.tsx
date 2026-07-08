import { Linkedin, Instagram } from "lucide-react";
import { cn } from "@/lib/utils";
import type { site } from "@/lib/portfolio-data";

type Social = (typeof site.socials)[number];

/**
 * SocialIcon — renders LinkedIn / Instagram glyph.
 */
export function SocialIcon({
  icon,
  className,
}: {
  icon: Social["icon"];
  className?: string;
}) {
  if (icon === "linkedin")
    return <Linkedin className={cn("h-full w-full", className)} strokeWidth={1.75} />;
  if (icon === "instagram")
    return <Instagram className={cn("h-full w-full", className)} strokeWidth={1.75} />;
  return null;
}

/**
 * SocialLinks — row of social icon buttons.
 */
export function SocialLinks({
  socials,
  size = "md",
  className,
  variant = "ink",
}: {
  socials: Social[];
  size?: "sm" | "md";
  className?: string;
  variant?: "ink" | "blue";
}) {
  const dim = size === "sm" ? "h-8 w-8" : "h-10 w-10";
  const iconSize = size === "sm" ? "h-4 w-4" : "h-5 w-5";
  const color =
    variant === "blue"
      ? "text-blue hover:bg-blue hover:text-white"
      : "text-ink hover:bg-blue hover:text-white";

  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {socials.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            className={cn(
              "inline-flex items-center justify-center rounded-full border border-hairline transition-colors duration-200",
              dim,
              color,
            )}
          >
            <span className={iconSize}>
              <SocialIcon icon={s.icon} />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
