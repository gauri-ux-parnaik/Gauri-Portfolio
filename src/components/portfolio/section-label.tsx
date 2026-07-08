import { cn } from "@/lib/utils";

/**
 * SectionLabel — a small blue square mark followed by a label, used as a
 * section eyebrow / page title (mirrors the original Wix site's accent).
 */
export function SectionLabel({
  children,
  className,
  as: Tag = "h2",
}: {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}) {
  return (
    <Tag
      className={cn(
        "flex items-center gap-2.5 text-2xl font-bold tracking-tight text-ink sm:text-3xl",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="inline-block h-3.5 w-3.5 rounded-[3px] bg-blue"
      />
      <span>{children}</span>
    </Tag>
  );
}
