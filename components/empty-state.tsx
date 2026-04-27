import * as React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

type Action = {
  label: string
  href?: string
  onClick?: () => void
  variant?: "primary" | "outline"
}

type Props = {
  icon?: React.ReactNode
  title: string
  description?: string
  actions?: Action[]
  className?: string
  /** Render the blueprint pattern background */
  pattern?: boolean
}

export function EmptyState({
  icon,
  title,
  description,
  actions = [],
  className,
  pattern = true,
}: Props) {
  return (
    <div
      className={cn(
        "relative bracket-corners bg-surface-2 border border-border rounded-lg px-6 py-12 md:px-10 md:py-16 text-center max-w-2xl mx-auto",
        className,
      )}
    >
      {pattern ? (
        <div
          className="absolute inset-0 blueprint-dots-light opacity-40 pointer-events-none rounded-lg"
          aria-hidden="true"
        />
      ) : null}
      <div className="relative">
        {icon ? (
          <div
            className="mx-auto mb-5 inline-flex h-14 w-14 items-center justify-center rounded-md bg-primary/10 text-primary"
            aria-hidden="true"
          >
            {icon}
          </div>
        ) : null}
        <h2 className="text-display-md text-2xl md:text-3xl">
          {title}
          <span className="brand-dot-lg" aria-hidden="true" />
        </h2>
        {description ? (
          <p className="mt-3 text-muted-foreground text-pretty prose-readable mx-auto">
            {description}
          </p>
        ) : null}

        {actions.length ? (
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {actions.map((a) => {
              const cls = cn(
                "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md font-semibold text-sm transition-colors",
                a.variant === "outline"
                  ? "border-2 border-foreground/15 hover:bg-foreground/5"
                  : "bg-primary text-primary-foreground hover:bg-primary/90",
              )
              if (a.href) {
                return (
                  <Link key={a.label} href={a.href} className={cls}>
                    {a.label}
                  </Link>
                )
              }
              return (
                <button key={a.label} type="button" onClick={a.onClick} className={cls}>
                  {a.label}
                </button>
              )
            })}
          </div>
        ) : null}
      </div>
    </div>
  )
}
