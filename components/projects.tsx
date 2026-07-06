"use client"

import Image from "next/image"
import { motion } from "motion/react"

const projects = [
  {
    title: "GreenLeaf",
    image: "https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?w=600&h=500&fit=crop",
    bgColor: "bg-emerald-700"
  },
  {
    title: "Sunrise Resort",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&h=500&fit=crop",
    bgColor: "bg-neutral-100"
  },
  {
    title: "Urban Studio",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=500&fit=crop",
    bgColor: "bg-stone-200"
  },
  {
    title: "Modern Living",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=500&fit=crop",
    bgColor: "bg-neutral-50"
  }
]

export function Projects() {
  return (
    <section id="projects" className="w-full px-6 md:px-12 lg:px-20 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-white border border-border rounded-full px-4 py-2 mb-8">
            <div className="w-2 h-2 bg-[#22B8CF] rounded-full" />
            <span className="text-xs font-medium tracking-widest uppercase">Progetti Recenti</span>
          </div>

          <h2 className="text-foreground mb-6">
            Vetrina dell&apos;Eccellenza
          </h2>

          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
            La tua visione, la nostra competenza. Collaboriamo per creare design di impatto rispettando tempi e budget, spingendo avanti le tue ambizioni di business.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div 
              key={index} 
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <motion.div 
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className={`${project.bgColor} rounded-2xl overflow-hidden aspect-[4/3] relative shadow-lg`}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </motion.div>
              <motion.h3 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-lg font-semibold text-foreground mt-4 tracking-tight"
              >
                {project.title}
              </motion.h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
