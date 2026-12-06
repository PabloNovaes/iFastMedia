"use client";

import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import {
  Airplane01Icon,
  Briefcase01Icon,
  Building02Icon,
  FactoryIcon,
  HandshakeIcon,
  HeartPulseIcon,
  RestaurantIcon,
  ShoppingCart01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const sectors = [
  { title: "Studi Professionali", icon: Briefcase01Icon, note: "Avvocati, commercialisti, consulenti", tags: ["Siti Web", "SEO Locale"], span: "lg:col-span-2 lg:row-span-2", big: true },
  { title: "Immobiliare", icon: Building02Icon, note: "Agenzie e portali immobiliari", tags: ["Siti Web", "Google Ads"] },
  { title: "Ristorazione", icon: RestaurantIcon, note: "Ristoranti, bar e locali", tags: ["Social Media", "SEO Locale"] },
  { title: "E-commerce", icon: ShoppingCart01Icon, note: "Vendita online e marketplace", tags: ["E-commerce", "Google Ads"], span: "sm:col-span-2 lg:col-span-2" },
  { title: "Industria", icon: FactoryIcon, note: "Aziende manifatturiere e B2B", tags: ["Siti Web", "SEO"] },
  { title: "Servizi B2B", icon: HandshakeIcon, note: "Consulenza e servizi alle imprese", tags: ["Siti Web", "LinkedIn"] },
  { title: "Turismo e Hospitality", icon: Airplane01Icon, note: "Hotel, resort e tour operator", tags: ["Social Media", "Google Ads"] },
  { title: "Healthcare", icon: HeartPulseIcon, note: "Cliniche e studi medici", tags: ["Siti Web", "SEO Locale"] },
];

export function Projects() {
  return (
    <section id="sectors" className="w-full px-5 md:px-8 pb-16 md:pb-28">
      <div className="max-w-6xl mx-auto">
        <Reveal className="grid lg:grid-cols-[1fr_380px] gap-6 lg:items-end mb-12 md:mb-16">
          <div>
            <Eyebrow label="Settori" className="mb-6" />
            <h2 className="text-ink text-[36px] md:text-5xl lg:text-[56px] leading-[1.02] tracking-[-0.045em]">
              Settori in cui <span className="marker-lime">operiamo</span>.
            </h2>
          </div>
          <p className="text-ink/60 leading-relaxed">
            Aiutiamo attività locali, PMI, e-commerce e liberi professionisti a sviluppare una presenza digitale efficace, con una strategia costruita su misura.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(230px,auto)] gap-3 md:gap-4">
          {sectors.map((s, i) => (
            <Reveal
              key={s.title}
              delay={(i % 4) * 0.06}
              className={`group relative overflow-hidden ${"span" in s ? s.span : ""} rounded-[24px] bg-paper border border-transparent p-4 md:p-6 min-h-0 md:min-h-[230px] lg:min-h-0 flex flex-col justify-between gap-6 md:gap-8 transition-all duration-300 hover:border-lime hover:bg-white hover:-translate-y-1 active:border-lime`}>
              {"big" in s && (
                <div aria-hidden className="pointer-events-none absolute inset-0 grid-dots opacity-70 [mask-image:radial-gradient(ellipse_80%_70%_at_85%_10%,black,transparent_70%)]" />
              )}
              <div className="relative flex items-start justify-between">
                <span className={`grid place-items-center rounded-full bg-white text-ink border border-line transition-colors group-hover:border-lime ${"big" in s ? "w-11 h-11 lg:w-14 lg:h-14" : "w-11 h-11"}`}>
                  <HugeiconsIcon icon={s.icon} className="w-5 h-5" />
                </span>
                <span className="text-xs text-ink/40">0{i + 1}</span>
              </div>
              <div className="relative">
                <h3 className={`tracking-[-0.03em] mb-1 ${"big" in s ? "text-2xl lg:text-[40px] lg:leading-[1.05] lg:mb-2" : "text-xl"}`}>{s.title}</h3>
                <p className={`text-ink/55 mb-4 ${"big" in s ? "text-sm lg:text-base" : "text-sm"}`}>{s.note}</p>
                <div className="flex flex-wrap gap-1.5">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white border border-line text-ink/70 text-[11px] px-2.5 py-1">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
