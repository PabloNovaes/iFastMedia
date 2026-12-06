"use client";

import { BarsMock, RoadmapMock, SocialMock, WebMock } from "@/components/mockups";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

const items = [
  { n: "01", label: "Sviluppo Web", description: "Siti veloci, moderni e pensati per convertire.", visual: <WebMock />, cls: "md:col-span-2 md:row-span-1", dark: false },
  { n: "02", label: "Performance Marketing", description: "Campagne che generano risultati misurabili.", visual: <BarsMock />, cls: "md:col-span-1", dark: true },
  { n: "03", label: "Digital Strategy", description: "Strategie su misura per raggiungere i tuoi obiettivi.", visual: <RoadmapMock />, cls: "md:col-span-1", dark: false },
  { n: "04", label: "Social Media", description: "Contenuti che coinvolgono e creano relazioni.", visual: <SocialMock />, cls: "md:col-span-2", dark: false },
];

export function About() {
  return (
    <section id="about" className="w-full px-5 md:px-8 py-16 md:py-28">
      <div className="max-w-6xl mx-auto">
        <Reveal className="grid lg:grid-cols-[1fr_auto] gap-8 lg:items-end mb-12 md:mb-16">
          <div className="max-w-3xl">
            <Eyebrow label="Chi siamo" className="mb-6" />
            <h2 className="text-ink text-[34px] md:text-5xl lg:text-[56px] leading-[1.02] tracking-[-0.045em]">
              Trasformiamo la tua presenza online in <span className="marker-lime">risultati concreti</span>.{" "}
              <span className="text-ink/40">Più traffico, più contatti, più clienti.</span>
            </h2>
          </div>
          <Link
            href="#process"
            className="group inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.1em] text-ink">
            Scopri il nostro metodo
            <span className="grid place-items-center w-9 h-9 rounded-full bg-ink text-lime transition-transform duration-300 group-hover:translate-x-1">
              <HugeiconsIcon icon={ArrowRight01Icon} className="w-4 h-4" />
            </span>
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
          {items.map((it, i) => (
            <Reveal
              key={it.n}
              delay={i * 0.07}
              className={`relative overflow-hidden rounded-[28px] p-6 md:p-8 min-h-[340px] flex flex-col justify-between ${
                it.dark ? "bg-forest text-white" : "bg-paper text-ink"
              } ${it.cls}`}>
              <div className="flex items-start justify-between text-xs">
                <span className={it.dark ? "text-white/50" : "text-ink/45"}>{it.n}</span>
                <span className="flex gap-1.5">
                  {[0, 1, 2, 3].map((d) => (
                    <i
                      key={d}
                      className={`w-2 h-2 rounded-full ${
                        d === i ? "bg-lime border border-ink/20" : it.dark ? "bg-white/15" : "bg-ink/10"
                      }`}
                    />
                  ))}
                </span>
              </div>

              <div className="flex-1 flex items-center justify-center py-6">
                <div className={it.cls.includes("col-span-2") ? "w-full max-w-md" : "w-full max-w-[250px]"}>
                  {it.visual}
                </div>
              </div>

              <div>
                <h3 className="text-2xl tracking-[-0.04em]">{it.label}</h3>
                <p className={`mt-1.5 text-[15px] ${it.dark ? "text-white/60" : "text-ink/55"}`}>{it.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
