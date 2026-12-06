"use client";

import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { useState } from "react";

const field =
  "w-full rounded-2xl bg-white/6 border border-white/10 px-5 py-4 text-[15px] text-white placeholder:text-white/35 outline-none focus:border-lime/60 focus:bg-white/8 transition-colors";

export function ContactCTA() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Richiesta di consulenza da ${form.name || "sito web"}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name} — ${form.email}`);
    window.location.href = `mailto:hello@webfastagency.it?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="w-full px-3 md:px-6 pb-3 md:pb-6">
      <Reveal className="relative max-w-[1240px] mx-auto rounded-[32px] md:rounded-[44px] bg-forest text-white overflow-hidden px-5 md:px-12 lg:px-16 py-14 md:py-24">
        <div className="pointer-events-none absolute -bottom-48 -left-32 w-[560px] h-[560px] rounded-full bg-lime/12 blur-3xl" />
        <div className="relative grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <Eyebrow label="Contattaci" variant="dark" className="mb-6" />
            <h2 className="text-[38px] md:text-5xl lg:text-[58px] leading-[1] tracking-[-0.045em]">
              Parliamo del tuo prossimo <span className="text-lime">progetto digitale</span>.
            </h2>
            <p className="mt-6 text-white/60 leading-relaxed max-w-md">
              Hai un progetto da sviluppare o vuoi migliorare la tua presenza online? Analizzeremo il tuo business e ti
              proporremo una strategia digitale su misura.
            </p>
            <ul className="mt-8 space-y-3 text-[15px]">
              {["Consulenza gratuita, senza impegno", "Budget su misura", "Team a Milano"].map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <span className="grid place-items-center w-6 h-6 rounded-full bg-lime text-ink text-[11px]">✓</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} type="text" placeholder="Il tuo nome" aria-label="Il tuo nome" className={field} />
            <input required value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} type="email" placeholder="La tua email" aria-label="La tua email" className={field} />
            <textarea required value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} placeholder="Raccontaci il tuo progetto..." aria-label="Messaggio" rows={5} className={`${field} resize-none`} />
            <button
              type="submit"
              className="mt-2 inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-lime text-ink text-base font-medium tracking-[-0.01em] transition-all hover:brightness-95 hover:-translate-y-px">
              <i className="w-1.5 h-1.5 rounded-full bg-ink" />
              Richiedi una consulenza gratuita
            </button>
          </form>
        </div>
      </Reveal>
    </section>
  );
}
