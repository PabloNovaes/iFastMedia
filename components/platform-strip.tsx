"use client";

import { Sparkle } from "lucide-react";
import { motion } from "motion/react";

const platforms = ["Google Ads", "Meta Ads", "Instagram", "TikTok", "LinkedIn"];

export function PlatformStrip() {
  return (
    <section className="w-full px-6 md:px-12 lg:px-20 py-8 border-b border-foreground/10">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-6 md:gap-10">
        <div className="flex items-center gap-2 shrink-0">
          <Sparkle className="w-4 h-4 text-primary fill-primary" />
          <span className="text-xs font-medium tracking-wide text-foreground/50 max-w-[160px] md:max-w-none">
            Lavoriamo con le principali piattaforme
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-10 gap-y-3">
          {platforms.map((platform) => (
            <span
              key={platform}
              className="text-lg font-bold tracking-tight text-foreground/25 hover:text-foreground/60 transition-colors duration-300">
              {platform}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
