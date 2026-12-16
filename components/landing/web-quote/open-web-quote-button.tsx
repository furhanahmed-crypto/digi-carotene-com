"use client"

import { ArrowRight } from "lucide-react"

import { useWebQuote } from "@/components/landing/web-quote/web-quote-provider"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type OpenWebQuoteButtonProps = {
  ctaLocation: string
  label?: string
  need?: string
  className?: string
  size?: "default" | "sm" | "lg"
  variant?: "default" | "outline"
}

export function OpenWebQuoteButton({
  ctaLocation,
  label = "Get my free quote",
  need,
  className,
  size = "lg",
  variant = "default",
}: OpenWebQuoteButtonProps) {
  const { openQuote } = useWebQuote()

  return (
    <Button
      type="button"
      size={size}
      variant={variant}
      className={cn(className)}
      onClick={() => openQuote({ ctaLocation, need })}
    >
      {label}
      <ArrowRight className="size-4" aria-hidden />
    </Button>
  )
}
