"use client"

import Image from "next/image"
import { motion } from "motion/react"

const images = [
  "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=500&h=650&fit=crop",
  "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=500&h=650&fit=crop",
  "https://images.unsplash.com/photo-1551434678-e076c223a692?w=500&h=650&fit=crop",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&h=650&fit=crop",
]

export function Gallery() {
  return (
    <section className="w-full px-6 md:px-12 lg:px-20 pb-16 md:pb-24">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {images.map((src, index) => (
          <motion.div
            key={src}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-foreground/10 group"
          >
            <Image
              src={src}
              alt=""
              fill
              className="object-cover grayscale contrast-125 transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/30 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
