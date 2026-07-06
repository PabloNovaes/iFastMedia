"use client"

import Image from "next/image"
import { FolderGit2, ArrowUpRight } from "lucide-react"
import { motion } from "motion/react"
import { FadeIn } from "@/components/fade-in"

const projects = [
  {
    title: "GreenLeaf",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?w=600&h=500&fit=crop",
  },
  {
    title: "Sunrise Resort",
    category: "Web Design",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&h=500&fit=crop",
  },
  {
    title: "Urban Studio",
    category: "UI/UX",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=500&fit=crop",
  },
  {
    title: "Modern Living",
    category: "Sviluppo",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=500&fit=crop",
  },
]

export function Projects() {
  return (
    <section id="projects" className="w-full px-6 py-24 mx-auto max-w-5xl">
      <div className="text-center mb-12">
        <FadeIn className="flex justify-center">
          <div className="flex w-fit items-center gap-1.5 py-1 pl-1.5 pr-3 rounded-full bg-white/[0.04] border border-white/10 text-xs">
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-sky-500/15 text-sky-400">
              <FolderGit2 className="w-3 h-3" />
            </span>
            <span className="uppercase tracking-[0.18em] text-white/70">Progetti Recenti</span>
          </div>
        </FadeIn>

        <FadeIn delay={0.08} className="mt-8">
          <h2 className="text-white text-balance">Vetrina dell&apos;Eccellenza</h2>
        </FadeIn>

        <FadeIn delay={0.16} className="mt-6">
          <p className="text-white/50 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            La tua visione, la nostra competenza. Collaboriamo per creare design di impatto
            rispettando tempi e budget, spingendo avanti le tue ambizioni.
          </p>
        </FadeIn>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <motion.a
            href="#"
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45, delay: i * 0.08, ease: "easeOut" }}
            whileHover={{ y: -3 }}
            className="group block rounded-2xl overflow-hidden bg-white/[0.03] border border-white/8 transition-all duration-300 hover:border-sky-500/25"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60" />
            </div>
            <div className="flex items-center justify-between p-5">
              <div>
                <h3 className="text-lg font-heading font-bold text-white tracking-tight">
                  {project.title}
                </h3>
                <span className="text-xs text-white/40 uppercase tracking-[0.18em]">
                  {project.category}
                </span>
              </div>
              <span className="flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.04] border border-white/10 text-white/60 transition-all duration-300 group-hover:bg-sky-500 group-hover:text-gray-950 group-hover:border-transparent">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
