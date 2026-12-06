"use client";

import { Reveal } from "@/components/ui/reveal";
import { ArrowRight01Icon, ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";

/* Modelo A — cartaz tipográfico, com contraste suavizado:
   - fundos escuros em verde-petróleo (forest), nunca preto puro
   - linhas e contornos em ink/15–36%, em vez de ink sólido
   - destaque em ciano claro (tint) nas áreas grandes; ciano cheio só em detalhes
   - blocos escuros com cantos grandes e margem, sem corte seco de borda a borda */

const wrap = "mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-16";
const label = "text-[11px] font-medium uppercase tracking-[0.14em] text-ink/70";
const h2 = "text-[38px] md:text-[56px] lg:text-[72px] leading-[1] tracking-[-0.055em] text-ink/90";
const darkBlock = "mx-3 md:mx-6 rounded-[32px] md:rounded-[48px] bg-forest text-white relative overflow-hidden";

function Circle({ size = "lg", tone = "lime" }: { size?: "sm" | "lg"; tone?: "lime" | "forest" }) {
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-1 ${
        size === "lg" ? "w-14 h-14 md:w-[72px] md:h-[72px]" : "w-11 h-11"
      } ${tone === "lime" ? "bg-lime text-ink" : "bg-forest text-lime"}`}>
      <HugeiconsIcon icon={ArrowUpRight01Icon} className={size === "lg" ? "w-6 h-6" : "w-4 h-4"} />
    </span>
  );
}

/* ───────────────────────── Hero ───────────────────────── */

const stepWords = ["Analisi", "Strategia", "Sviluppo", "Risultati"];
const serviceWords = ["Siti Web", "Social Media", "Google Ads", "SEO"];

function Strip({ words, className }: { words: string[]; className: string }) {
  return (
    <div className={`absolute left-[-4%] right-[-4%] flex items-center gap-6 md:gap-10 overflow-hidden whitespace-nowrap px-6 ${className}`}>
      {[...words, ...words, ...words].map((w, i) => (
        <span key={i} className="flex items-center gap-6 md:gap-10 text-[15px] md:text-[26px] tracking-[-0.03em]">
          {w}
          <i className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-current opacity-50" />
        </span>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden pt-28 md:pt-40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] grid-dots opacity-70 [mask-image:linear-gradient(black,transparent_80%)]" />
      <div className={`${wrap} relative`}>
        <motion.h1
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-[42px] min-[400px]:text-[48px] sm:text-[64px] md:text-[70px] lg:text-[84px] xl:text-[108px] 2xl:text-[116px] leading-[0.92] tracking-[-0.058em] text-ink/90 md:whitespace-nowrap">
          Strategie digitali
          <br />
          <span className="outline-soft">di nuova generazione</span>
          <br />
          per <span className="marker-soft">aziende in crescita</span>.
        </motion.h1>

        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 md:mt-12 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <p className="max-w-md text-base md:text-lg leading-relaxed text-ink/60">
            Realizziamo siti web professionali, e-commerce e campagne pubblicitarie per aumentare visibilità, lead e vendite.
          </p>
          <div className="flex items-center gap-6 md:gap-8">
            <Link href="#services" className="group flex items-center gap-4 text-base md:text-lg font-medium">
              <Circle />
              Guarda i Servizi
            </Link>
            <Link href="#contact" className="text-[15px] md:text-base border-b border-ink/40 hover:border-ink transition-colors pb-0.5">
              Contattaci
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="relative mt-14 md:mt-20 h-[190px] md:h-[250px] overflow-hidden">
        <Strip words={stepWords} className="top-[26px] md:top-[44px] h-[44px] md:h-[64px] -rotate-[2deg] bg-lime/85 text-forest" />
        <Strip words={serviceWords} className="top-[78px] md:top-[120px] h-[48px] md:h-[72px] rotate-[2deg] bg-forest text-white/90" />
      </div>
    </section>
  );
}

/* ───────────────────────── About ───────────────────────── */

const about = [
  { n: "01", l: "Sviluppo Web", d: "Siti veloci, moderni e pensati per convertire." },
  { n: "02", l: "Performance Marketing", d: "Campagne che generano risultati misurabili." },
  { n: "03", l: "Digital Strategy", d: "Strategie su misura per raggiungere i tuoi obiettivi." },
  { n: "04", l: "Social Media", d: "Contenuti che coinvolgono e creano relazioni." },
];

export function About() {
  return (
    <section id="about" className={`${wrap} pt-8 md:pt-14 pb-20 md:pb-32`}>
      <Reveal>
        <h2 className={`${h2} max-w-[1100px]`}>
          Trasformiamo la tua presenza online in <span className="marker-soft">risultati concreti</span>.{" "}
          <span className="text-ink/35">Più traffico, più contatti, più clienti.</span>
        </h2>
        <Link href="#process" className="group mt-8 md:mt-10 inline-flex items-center gap-3.5 text-base font-medium">
          <span className="grid place-items-center w-12 h-12 rounded-full bg-forest text-lime transition-transform duration-300 group-hover:translate-x-1">
            <HugeiconsIcon icon={ArrowRight01Icon} className="w-5 h-5" />
          </span>
          Scopri il nostro metodo
        </Link>
      </Reveal>

      <div className="mt-14 md:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-10">
        {about.map((a, i) => (
          <Reveal key={a.n} delay={i * 0.06} className="group border-t border-ink/15 pt-5 transition-colors hover:border-lime">
            <div className="text-[13px] text-ink/45">{a.n}</div>
            <div className="mt-8 md:mt-10 text-[26px] leading-tight tracking-[-0.04em] text-ink/90">{a.l}</div>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/55">{a.d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── Services ───────────────────────── */

const services = [
  { t: "Siti Web Professionali", d: "Il tuo sito è la tua stretta di mano digitale: la prima cosa che le persone notano di te online. Lo rendiamo solido, amichevole e indimenticabile.", tags: ["UI/UX Design", "Siti su Misura", "E-commerce", "CMS"] },
  { t: "Social Media Marketing", d: "Internet è un posto rumoroso. Con noi non ti limiti a distinguerti: brilli. Ti aiutiamo a essere dove sono i tuoi clienti, che sia Instagram o Google.", tags: ["Content Creation", "Piano Editoriale", "Community Mgmt", "Influencer"] },
  { t: "Google Ads e Meta Ads", d: "Creiamo campagne Search, Display, YouTube, Facebook e Instagram Ads, monitorate costantemente per massimizzare il ritorno sull'investimento.", tags: ["Google Ads", "Meta Ads", "Reportistica", "Ottimizzazione ROI"] },
  { t: "SEO e Posizionamento", d: "Miglioriamo il posizionamento del tuo sito con SEO tecnica, on-page, locale e link building per aumentare il traffico organico.", tags: ["SEO Tecnica", "SEO Locale", "Link Building", "Analisi Dati"] },
];

export function Services() {
  const [active, setActive] = useState(0);
  return (
    <section id="services" className={`${wrap} pb-20 md:pb-32`}>
      <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
        <div className="text-[64px] md:text-[96px] leading-[0.9] tracking-[-0.06em] text-ink/90">
          Servizi<span className="text-lime">.</span>
        </div>
        <p className="max-w-sm text-base md:text-[17px] leading-relaxed text-ink/60">
          Creiamo esperienze digitali ad alte performance attraverso design strategico, ottimizzazione SEO e campagne mirate.
        </p>
      </Reveal>

      <div className="border-b border-ink/12">
        {services.map((s, i) => {
          const on = i === active;
          return (
            <button
              key={s.t}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              aria-expanded={on}
              className={`block w-full text-left border-t border-ink/12 px-4 md:px-6 -mx-4 md:-mx-6 rounded-[20px] md:rounded-[28px] transition-colors duration-300 ${
                on ? "bg-lime-tint/70 border-transparent" : "hover:bg-paper"
              }`}
              style={{ width: "calc(100% + 2rem)" }}>
              <div className="grid lg:grid-cols-[70px_1fr_400px] gap-x-6 gap-y-3 py-6 md:py-8 items-start">
                <span className="text-sm text-ink/50 lg:pt-5">0{i + 1}</span>
                <span className={`text-[32px] md:text-[56px] lg:text-[64px] leading-[1.02] tracking-[-0.055em] transition-colors ${on ? "text-ink/90" : "text-ink/70"}`}>
                  {s.t}
                </span>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden lg:pt-3">
                      <p className="text-[15px] leading-relaxed text-ink/65">{s.d}</p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {s.tags.map((t) => (
                          <span key={t} className="rounded-full border border-ink/20 bg-white/70 px-3 py-1 text-xs text-ink/75">
                            {t}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

/* ───────────────────────── Stats (bloco verde-petróleo) ───────────────────────── */

const stats = [
  { v: "100%", l: "Strategie Personalizzate", d: "Ogni progetto nasce da un'attenta analisi del mercato e dei competitor." },
  { v: "Data-Driven", l: "Focus sui Risultati", d: "Lavoriamo per trasformare gli investimenti in risultati misurabili." },
  { v: "Continuous", l: "Supporto Continuo", d: "Accompagniamo il tuo business in ogni fase della crescita." },
  { v: "Milano", l: "Presenza Locale", d: "Esperti in SEO Locale e posizionamento strategico sul territorio." },
];

export function Stats() {
  return (
    <section className={darkBlock}>
      <div className="pointer-events-none absolute -top-40 -right-32 w-[520px] h-[520px] rounded-full bg-lime/12 blur-3xl" />
      <div className={`${wrap} relative py-16 md:py-24`}>
        <div className="mb-10 md:mb-12 text-[11px] font-medium uppercase tracking-[0.14em] text-white/55">I nostri numeri</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-10">
          {stats.map((s, i) => (
            <Reveal key={s.l} delay={i * 0.06} className="border-t border-white/18 pt-6">
              <div className={`flex items-end h-[64px] md:h-[84px] tracking-[-0.055em] leading-none ${i === 0 ? "text-[64px] md:text-[84px] text-lime" : "text-[34px] md:text-[44px] text-white/95"}`}>
                {s.v}
              </div>
              <div className="mt-5 text-base text-white/90">{s.l}</div>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{s.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Process ───────────────────────── */

const steps = [
  { t: "Analisi e Strategia", d: "Studiamo a fondo il tuo brand, i tuoi obiettivi e il tuo pubblico. Attraverso discussioni collaborative e ricerca, costruiamo una roadmap chiara su misura per te." },
  { t: "Design e Creatività", d: "Trasformiamo la strategia in un'identità visiva coerente: sito, contenuti e campagne che parlano la lingua del tuo brand." },
  { t: "Sviluppo e Lancio", d: "Realizziamo il sito web, le campagne pubblicitarie e i contenuti social, testando ogni dettaglio prima del lancio ufficiale." },
  { t: "Ottimizzazione Continua", d: "Monitoriamo costantemente le performance e ottimizziamo la strategia nel tempo per migliorare sempre i risultati." },
];

export function Process() {
  return (
    <section id="process" className={`${wrap} py-20 md:py-32`}>
      <Reveal>
        <div className={`${label} mb-6`}>Come Lavoriamo</div>
        <h2 className={`${h2} max-w-[900px]`}>
          Dall&apos;idea all&apos;impatto: il nostro metodo lo rende <span className="marker-soft">semplice</span>.
        </h2>
      </Reveal>
      <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-12">
        {steps.map((s, i) => (
          <Reveal key={s.t} delay={i * 0.07} className="group">
            <div className="outline-soft text-[96px] md:text-[130px] xl:text-[150px] leading-[0.85] tracking-[-0.07em] group-hover:[-webkit-text-stroke-color:rgb(34,184,207)]">
              0{i + 1}
            </div>
            <div className="mt-6 border-t border-ink/15 pt-5">
              <h3 className="text-[24px] md:text-[26px] leading-[1.05] tracking-[-0.04em] text-ink/90 lg:min-h-[2.1em]">{s.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/55">{s.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── Sectors (nuvem tipográfica) ───────────────────────── */

const sectors = ["Studi Professionali", "Immobiliare", "Ristorazione", "E-commerce", "Industria", "Servizi B2B", "Turismo e Hospitality", "Healthcare"];

export function Sectors() {
  return (
    <section id="sectors" className={`${wrap} pb-20 md:pb-32`}>
      <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10 md:mb-12">
        <div className={label}>Settori</div>
        <p className="max-w-md text-base leading-relaxed text-ink/60">
          Aiutiamo attività locali, PMI, e-commerce e liberi professionisti a sviluppare una presenza digitale efficace, con una strategia costruita su misura.
        </p>
      </Reveal>
      <Reveal className="text-[36px] sm:text-[52px] lg:text-[72px] xl:text-[80px] leading-[1.08] tracking-[-0.06em]">
        {sectors.map((s, i) => (
          <span key={s} className="inline-block whitespace-nowrap">
            <span className={i % 2 ? "outline-soft hover:!text-ink/85 cursor-default" : "text-ink/90"}>{s}</span>
            <span className="px-2.5 md:px-4 text-lime/90">/</span>{" "}
          </span>
        ))}
      </Reveal>
    </section>
  );
}

/* ───────────────────────── Testimonials ───────────────────────── */

const testimonials = [
  { m: "2x", ml: "lead qualificati in 6 mesi", q: "Il team ha capito il nostro settore fin dal primo incontro e la strategia si è vista nei numeri, non solo nelle slide.", n: "Alessandro Ferri", r: "CEO, Studio Legale Ferri & Associati" },
  { m: "Report", ml: "chiari ogni mese, senza tecnicismi", q: "Approccio serio e trasparente. Ogni mese ricevo risultati reali su Google e Meta Ads. Finalmente un partner e non solo un fornitore.", n: "Chiara Bellini", r: "Marketing Manager, Bellini Immobiliare" },
  { m: "3x", ml: "tasso di conversione dell'e-commerce", q: "Velocità, design e SEO tecnica curati nei minimi dettagli. Il nuovo shop converte il triplo rispetto alla piattaforma precedente.", n: "Davide Conti", r: "Founder, Conti Home & Living" },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  return (
    <section className="mx-3 md:mx-6 rounded-[32px] md:rounded-[48px] bg-paper">
      <div className={`${wrap} py-16 md:py-24`}>
        <div className={`${label} mb-8 md:mb-10`}>Testimonianze</div>
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="grid lg:grid-cols-[400px_1fr] gap-8 lg:gap-14 items-start">
            <div>
              <div className="outline-soft text-[96px] md:text-[150px] xl:text-[200px] leading-[0.85] tracking-[-0.08em]">{t.m}</div>
              <div className="mt-4 text-base text-ink/55">{t.ml}</div>
            </div>
            <p className="text-[26px] md:text-[38px] xl:text-[44px] leading-[1.1] tracking-[-0.045em] text-ink/85">“{t.q}”</p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-12 md:mt-16 grid sm:grid-cols-3 gap-x-7 gap-y-4">
          {testimonials.map((x, k) => (
            <button
              key={x.n}
              onClick={() => setI(k)}
              aria-pressed={k === i}
              className={`text-left border-t pt-4 transition-all ${k === i ? "border-ink/60 opacity-100" : "border-ink/15 opacity-55 hover:opacity-80"}`}>
              <div className="text-base font-medium">{x.n}</div>
              <div className="mt-0.5 text-[13px] text-ink/55">{x.r}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */

const faqs = [
  { q: "Quanto costa realizzare un sito web?", a: "Il costo varia in base alle funzionalità richieste, al numero di pagine e agli obiettivi del progetto. Offriamo soluzioni personalizzate per ogni budget." },
  { q: "Quanto tempo serve per vedere risultati con la SEO?", a: "Generalmente i primi risultati si possono osservare dopo alcuni mesi, mentre una crescita stabile richiede una strategia continuativa." },
  { q: "Gestite anche i social media aziendali?", a: "Sì. Ci occupiamo di gestione completa dei social network, dalla creazione dei contenuti alle campagne sponsorizzate." },
  { q: "Posso richiedere solo campagne pubblicitarie?", a: "Certamente. Possiamo gestire esclusivamente attività di advertising su Google, Facebook, Instagram e LinkedIn." },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className={`${wrap} py-20 md:py-32 grid lg:grid-cols-[1fr_1.5fr] gap-10 lg:gap-16`}>
      <Reveal>
        <div className="text-[64px] md:text-[96px] leading-[0.92] tracking-[-0.06em] text-ink/90">
          FAQ<span className="text-lime">?</span>
        </div>
        <p className="mt-6 max-w-xs text-base leading-relaxed text-ink/60">
          Non trovi la risposta che cerchi? Scrivici, ti rispondiamo entro un giorno lavorativo.
        </p>
      </Reveal>
      <div className="border-b border-ink/12">
        {faqs.map((f, k) => {
          const on = open === k;
          return (
            <div key={f.q} className="border-t border-ink/12">
              <button onClick={() => setOpen(on ? null : k)} aria-expanded={on} className="flex w-full items-baseline justify-between gap-6 py-5 md:py-6 text-left">
                <span className="flex items-baseline gap-4 md:gap-5">
                  <span className="text-[13px] text-ink/45 tabular-nums">0{k + 1}</span>
                  <span className="text-[20px] md:text-[28px] leading-tight tracking-[-0.04em] text-ink/90">{f.q}</span>
                </span>
                <span className="text-[30px] leading-none text-ink/60">{on ? "–" : "+"}</span>
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="overflow-hidden">
                    <p className="pb-6 pl-8 md:pl-10 pr-10 max-w-[640px] text-base leading-relaxed text-ink/60">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ───────────────────────── Contact + footer (um bloco só) ───────────────────────── */

const field = "w-full border-0 border-b border-white/25 bg-transparent py-4 text-[17px] text-white placeholder:text-white/45 outline-none transition-colors focus:border-lime/70";
const contacts = [
  { l: "Telefono", v: "+39 02 5555 0134" },
  { l: "Email", v: "hello@webfastagency.it" },
  { l: "Indirizzo", v: "Via Milano 20, 20100 Milano" },
  { l: "Orari", v: "Lun-Ven: 9.00 - 18.30" },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Richiesta di consulenza da ${form.name || "sito web"}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name} — ${form.email}`);
    window.location.href = `mailto:hello@webfastagency.it?subject=${subject}&body=${body}`;
  };
  return (
    <section id="contact" className={`${darkBlock} mb-3 md:mb-6`}>
      <div className="pointer-events-none absolute -bottom-48 -left-32 w-[560px] h-[560px] rounded-full bg-lime/12 blur-3xl" />
      <div className={`${wrap} relative pt-16 md:pt-24`}>
        <Reveal>
          <h2 className="text-[40px] md:text-[72px] lg:text-[96px] xl:text-[104px] leading-[0.94] tracking-[-0.06em] max-w-[1100px]">
            Parliamo del tuo prossimo <span className="text-lime">progetto digitale</span>.
          </h2>
        </Reveal>
        <div className="mt-12 md:mt-16 grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <p className="max-w-md text-base md:text-lg leading-relaxed text-white/65">
              Hai un progetto da sviluppare o vuoi migliorare la tua presenza online? Analizzeremo il tuo business e ti proporremo una strategia digitale su misura.
            </p>
            <ul className="mt-7 space-y-3 text-base">
              {["Consulenza gratuita, senza impegno", "Budget su misura", "Team a Milano"].map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <i className="w-2 h-2 rounded-full bg-lime" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <form onSubmit={submit}>
            <input required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Il tuo nome" aria-label="Il tuo nome" className={field} />
            <input required type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} placeholder="La tua email" aria-label="La tua email" className={field} />
            <textarea required rows={3} value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} placeholder="Raccontaci il tuo progetto..." aria-label="Messaggio" className={`${field} resize-none`} />
            <button type="submit" className="group mt-8 flex items-center gap-4 text-lg md:text-xl">
              <Circle />
              Richiedi una consulenza gratuita
            </button>
          </form>
        </div>

        <div className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/15 py-8">
          {contacts.map((c) => (
            <div key={c.l}>
              <div className="mb-2 text-[11px] font-medium uppercase tracking-[0.14em] text-lime/90">{c.l}</div>
              <div className="text-sm md:text-[15px] text-white/75">{c.v}</div>
            </div>
          ))}
        </div>
        <div aria-hidden className="outline-soft-dark select-none whitespace-nowrap text-[26vw] md:text-[300px] xl:text-[330px] leading-[0.78] tracking-[-0.07em] -mx-2">
          WebFast
        </div>
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/15 py-6 text-[13px] text-white/45">
          <p>© WebFastAgency. Tutti i diritti riservati.</p>
          <p>Milano, Italia</p>
        </div>
      </div>
    </section>
  );
}
