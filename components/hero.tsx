"use client";

import { DashboardMock, LeadCard, RankCard } from "@/components/mockups";
import { PillLink } from "@/components/ui/pill-link";
import { motion } from "motion/react";

const fade = (delay: number) => ({
  initial: { y: 22, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function Hero() {
  return (
    <section id="hero" className="relative w-full overflow-hidden pt-28 md:pt-40">
      <div className="absolute inset-x-0 top-0 h-[640px] grid-dots [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />

      <div className="relative px-5 md:px-8 text-left md:text-center flex flex-col items-start md:items-stretch">
        <motion.a
          {...fade(0)}
          href="#services"
          className="inline-flex self-start md:self-center items-center gap-2.5 rounded-full border border-line bg-white pl-1.5 pr-4 py-1.5 text-[13px] hover:border-ink/25 transition-colors">
          <span className="rounded-full bg-ink text-lime text-[10px] font-medium tracking-wider px-2.5 py-1">
            MILANO
          </span>
          <span className="whitespace-nowrap">
            Web Agency<span className="max-sm:hidden"> e Social Media Marketing Agency</span>
          </span>
        </motion.a>

        <motion.h1
          {...fade(0.08)}
          className="mx-0 md:mx-auto mt-6 md:mt-7 max-w-4xl text-ink text-[34px] min-[400px]:text-[38px] leading-[1.02] sm:text-[60px] lg:text-[78px] tracking-[-0.045em]">
          Strategie digitali di nuova generazione per{" "}
          <span className="marker-lime">aziende in crescita</span>.
        </motion.h1>

        <motion.p
          {...fade(0.16)}
          className="md:mx-auto mt-5 md:mt-6 max-w-xl text-base md:text-lg leading-relaxed text-ink/60 text-pretty">
          Realizziamo siti web professionali, e-commerce e campagne pubblicitarie per aumentare visibilità, lead e
          vendite.
        </motion.p>

        <motion.div {...fade(0.24)} className="mt-7 md:mt-9 w-full flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center sm:justify-center gap-2.5 sm:gap-3">
          <PillLink href="#services" className="max-sm:w-full max-sm:justify-center">Guarda i Servizi</PillLink>
          <PillLink href="#contact" variant="light" className="max-sm:w-full max-sm:justify-center">
            Contattaci
          </PillLink>
        </motion.div>

        <motion.div
          {...fade(0.32)}
          className="hidden sm:flex mt-7 md:mt-8 items-center justify-center gap-3 sm:gap-5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-ink/45">
          {["Analisi", "Strategia", "Sviluppo"].map((s) => (
            <span key={s}>+ {s}</span>
          ))}
        </motion.div>
      </div>

      {/* Product stage */}
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto mt-12 md:mt-20 max-w-6xl px-3 md:px-8">
        <div className="relative mx-auto max-w-[700px] max-md:h-[330px] max-md:overflow-hidden max-md:[mask-image:linear-gradient(to_bottom,black_72%,transparent)] rounded-[26px] md:rounded-[34px] bg-ink p-2 md:p-2.5 shadow-[0_40px_80px_-30px_rgba(14,20,17,0.5)]">
          <DashboardMock />
        </div>
        <div className="md:hidden absolute right-5 bottom-3 scale-[0.88] origin-bottom-right">
          <LeadCard />
        </div>

        <motion.div
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="hidden xl:block absolute -left-10 top-28">
          <RankCard />
        </motion.div>
        <motion.div
          initial={{ x: 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.95 }}
          className="hidden xl:block absolute -right-10 top-56">
          <LeadCard />
        </motion.div>
        <p className="mt-4 text-center text-[11px] text-ink/35">Interfaccia dimostrativa, dati di esempio.</p>
      </motion.div>
    </section>
  );
}
