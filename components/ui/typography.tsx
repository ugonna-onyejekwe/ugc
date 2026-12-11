import { cn } from "@/lib/utils"
import type { ComponentProps } from "react"

type TypographyVariantType = "h1" | "h2" | "h3" | "p" | "li"

type TypographyPropsType = {
  variant: TypographyVariantType
} & ComponentProps<"h1"> &
  ComponentProps<"h2"> &
  ComponentProps<"h3"> &
  ComponentProps<"p"> &
  ComponentProps<"li">

const variantStyles: Record<TypographyVariantType, string> = {
  h1: "scroll-m-20 text-4xl font-extrabold  lg:text-5xl",
  h2: "scroll-m-20 text-2xl md:text-3xl font-semibold tracking-tight",
  h3: "scroll-m-20 text-lg md:text-xl font-semibold tracking-tight",
  p: "text-sm  text-muted-foreground ",
  li: "text-sm text-muted-foreground",
}

export function Typography({
  variant,
  className,
  children,
  ...props
}: TypographyPropsType) {
  const Component = variant

  return (
    <Component className={cn(variantStyles[variant], className)} {...props}>
      {children}
    </Component>
  )
}
