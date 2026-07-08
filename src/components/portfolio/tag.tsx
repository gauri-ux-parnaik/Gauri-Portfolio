import { cn } from "@/lib/utils";

/**
 * Tag — small pill used for project skill/method tags.
 */
export function Tag({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-blue/20 bg-blue/8 px-3 py-1 text-xs font-medium text-blue",
        className,
      )}
    >
      {children}
    </span>
  );
}
