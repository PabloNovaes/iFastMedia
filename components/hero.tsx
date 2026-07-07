"use client";

import { ArrowUpRight, Star } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "./header";

const heroTags = ["Analisi", "Strategia", "Sviluppo"];
const avatarSeeds = ["Giulia", "Marco", "Elena", "Luca"];

export function Hero() {
  return (
    <section className="relative w-full p-3 sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-noise relative max-w-7xl flex-1 mx-auto rounded-3xl sm:rounded-4xl overflow-hidden ring-1 ring-white/10 shadow-2xl shadow-black/40 min-h-[480px] sm:min-h-[560px] md:min-h-[640px] flex flex-col justify-between p-5 sm:p-6 md:p-10 md:pt-28">
        <div className="hidden md:block">
          <Header />
        </div>

        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=1600&h=1200&fit=crop"
            alt=""
            fill
            priority
            className="object-cover grayscale contrast-125 brightness-75"
          />
          <div className="absolute inset-0 bg-black/25 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/20" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,transparent_0%,black_75%)] opacity-60" />
        </div>

        <div className="relative flex items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm px-3 py-1.5">
            <span className="w-1.5 h-1.5 bg-primary rounded-full shrink-0 animate-pulse" />
            <span className="text-xs font-medium tracking-widest uppercase text-white/80">
              Web Agency &amp; Social Media Marketing
            </span>
          </div>
        </div>

        <div className="relative">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white text-[32px] leading-[1.1] tracking-[-1px] sm:text-[40px] sm:leading-[1.05] sm:tracking-[-1.5px] md:text-[64px] lg:text-[72px] font-bold max-w-3xl">
            Trasformiamo la Presenza Online dei Brand a Milano.
          </motion.h1>
        </div>

        <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {heroTags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium tracking-wide text-white/50">
                  + {tag}
                </span>
              ))}
            </div>

            <div className="hidden sm:flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {avatarSeeds.map((seed) => (
                  <div
                    key={seed}
                    className="w-7 h-7 rounded-full ring-2 ring-black overflow-hidden bg-white/10">
                    <Image
                      src={`https://api.dicebear.com/9.x/notionists/svg?seed=${seed}&backgroundColor=b6e3f4,c0aede,d1d4f9`}
                      alt=""
                      width={28}
                      height={28}
                      className="w-full h-full object-cover"
                      unoptimized
                    />
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-primary fill-primary" />
                  ))}
                </div>
                <span className="text-[11px] text-white/50 font-medium">50+ brand seguiti con successo</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-5 w-full sm:max-w-sm">
            <p className="text-sm text-white/60 leading-relaxed md:text-right">
              Siti Web, Social Media, Google &amp; Meta Ads e SEO per PMI,
              professionisti e startup.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-1.5 bg-primary hover:bg-primary/90 text-white px-5 py-3 rounded-full text-sm font-semibold whitespace-nowrap shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 hover:-translate-y-0.5">
                Richiedi Consulenza
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center justify-center gap-1.5 bg-white hover:bg-white/90 text-gray-950 px-5 py-3 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-300 hover:-translate-y-0.5">
                Scopri i Servizi
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
