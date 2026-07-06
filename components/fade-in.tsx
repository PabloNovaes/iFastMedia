"use client"

import { motion } from "motion/react"
import type { ReactNode } from "react"

interface FadeInProps {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  y?: number
  as?: "div" | "span" | "section" | "li"
}

/**
 * Canonical entrance primitive: opacity 0->1, y 14->0, easeOut, once.
 * No per-letter/word reveals — smooth and simple only.
 */
export function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.5,
  y = 14,
}: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
