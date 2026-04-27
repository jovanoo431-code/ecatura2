import * as React from "react"
import { cn } from "@/lib/utils"

type SectionPadding = "none" | "sm" | "md" | "lg" | "xl"
type SectionTone = "default" | "muted" | "dark" | "primary"

const paddingMap: Record<SectionPadding, string> = {
  none: "",
  sm: "py-10 md:py-14",
  md: "py-14 md:py-20",
  lg: "py-20 md:py-28",
  xl: "py-24 md:py-32",
}

const toneMap: Record<SectionTone, string> = {
  default: "bg-background text-foreground",
  muted: "bg-muted text-foreground",
  dark: "bg-secondary text-secondary-foreground on-dark",
  primary: "bg-primary text-primary-foreground",
}

type SectionProps = React.ComponentPropsWithoutRef<"section"> & {
  padding?: SectionPadding
  tone?: SectionTone
  containerClassName?: string
  bare?: boolean
}

export function Section({
  className,
  containerClassName,
  padding = "lg",
  tone = "default",
  bare = false,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "relative w-full",
        toneMap[tone],
        paddingMap[padding],
        className,
      )}
      {...props}
    >
      {bare ? (
        children
      ) : (
        <div className={cn("mx-auto max-w-7xl px-4 md:px-6", containerClassName)}>
          {children}
        </div>
      )}
    </section>
  )
}

type ContainerProps = React.ComponentPropsWithoutRef<"div"> & {
  size?: "sm" | "md" | "lg" | "xl" | "full"
}

const containerSize: Record<NonNullable<ContainerProps["size"]>, string> = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-7xl",
  xl: "max-w-[88rem]",
  full: "",
}

export function Container({
  className,
  size = "lg",
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full px-4 md:px-6", containerSize[size], className)}
      {...props}
    >
      {children}
    </div>
  )
}
