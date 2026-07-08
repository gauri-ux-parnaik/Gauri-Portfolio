"use client";

import { cn } from "@/lib/utils";
import { ImageOff } from "lucide-react";

type Shape = "circle" | "square";

/**
 * ImagePlaceholder — renders a styled empty state where a personal image
 * should go. The user can drop a real file at `src` (under /public) and the
 * <img> will render instead of the placeholder.
 *
 * Props:
 *  - src:       intended image path (e.g. "/images/profile.jpg")
 *  - alt:       alt text
 *  - shape:     "circle" | "square"
 *  - label:     small hint text shown in placeholder (e.g. "Profile photo")
 *  - className: sizing / extra classes (width/height REQUIRED via className)
 */
export function ImagePlaceholder({
  src,
  alt,
  shape = "square",
  label,
  className,
}: {
  src?: string;
  alt: string;
  shape?: Shape;
  label?: string;
  className?: string;
}) {
  const radius = shape === "circle" ? "rounded-full" : "rounded-2xl";

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-cream/70 ring-1 ring-hairline",
        radius,
        className,
      )}
      role="img"
      aria-label={alt}
    >
      {/* If a real asset exists, render it; otherwise show the empty state */}
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover"
        onError={(e) => {
          // hide broken img -> placeholder underneath shows through
          (e.currentTarget as HTMLImageElement).style.display = "none";
        }}
        onLoad={(e) => {
          (e.currentTarget as HTMLImageElement).style.display = "block";
        }}
        style={{ display: src ? "block" : "none" }}
      />

      {/* Placeholder empty state (always present, covered when img loads) */}
      <div
        className={cn(
          "pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 text-ink-soft/70",
          radius,
        )}
        aria-hidden="true"
      >
        <ImageOff className="h-6 w-6 opacity-60" strokeWidth={1.5} />
        {label ? (
          <span className="px-3 text-center text-[11px] font-medium uppercase tracking-[0.14em]">
            {label}
          </span>
        ) : null}
      </div>
    </div>
  );
}
