import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  align?: "left" | "center"
  invert?: boolean
  className?: string
}

/**
 * Heading riusabile con accent dot blu (richiamo logo Ecatura).
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  invert = false,
  className,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left"
  return (
    <div className={cn("max-w-3xl", alignClass, className)} data-reveal>
      {eyebrow && (
        <div
          className={cn(
            "inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium mb-4",
            invert ? "text-primary" : "text-primary",
          )}
        >
          <span className="block h-1.5 w-1.5 bg-primary rounded-[1px]" aria-hidden />
          {eyebrow}
        </div>
      )}
      <h2
        className={cn(
          "font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-balance",
          invert ? "text-white" : "text-secondary",
        )}
      >
        {title}
        <span className="inline-block ml-1 align-top mt-2 h-2 w-2 bg-primary rounded-[2px]" aria-hidden />
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base md:text-lg leading-relaxed text-pretty",
            invert ? "text-white/70" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
