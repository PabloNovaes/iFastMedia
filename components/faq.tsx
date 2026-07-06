"use client"

import { useState } from "react"
import { ChevronDown, HelpCircle } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { FadeIn } from "@/components/fade-in"

const faqs = [
  {
    question: "Quali servizi offre la vostra agenzia?",
    answer:
      "Offriamo servizi completi di web design, sviluppo web, UI/UX design e brand design per aiutare le aziende a stabilire una forte presenza digitale.",
  },
  {
    question: "Come può la vostra agenzia aiutare la mia azienda?",
    answer:
      "Aiutiamo le aziende a crescere creando siti web straordinari, migliorando l'esperienza utente e sviluppando identità di brand forti che risuonano con il tuo pubblico target.",
  },
  {
    question: "Qual è la vostra struttura dei prezzi?",
    answer:
      "Offriamo prezzi flessibili basati sulla portata e sui requisiti del progetto. Contattaci per un preventivo personalizzato in base alle tue esigenze specifiche.",
  },
  {
    question: "Cosa vi distingue dalla concorrenza?",
    answer:
      "Il nostro impegno per l'eccellenza, l'attenzione ai dettagli e il focus sul fornire risultati misurabili ci distinguono. Trattiamo ogni progetto come una partnership.",
  },
  {
    question: "Come vi tenete aggiornati sulle tendenze?",
    answer:
      "Il nostro team ricerca continuamente le tendenze del settore, partecipa a conferenze e si dedica allo sviluppo professionale per rimanere all'avanguardia.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="w-full px-6 py-24 mx-auto max-w-3xl">
      <div className="text-center mb-12">
        <FadeIn className="flex justify-center">
          <div className="flex w-fit items-center gap-1.5 py-1 pl-1.5 pr-3 rounded-full bg-white/[0.04] border border-white/10 text-xs">
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-sky-500/15 text-sky-400">
              <HelpCircle className="w-3 h-3" />
            </span>
            <span className="uppercase tracking-[0.18em] text-white/70">FAQ</span>
          </div>
        </FadeIn>

        <FadeIn delay={0.08} className="mt-8">
          <h2 className="text-white">Domande Frequenti</h2>
        </FadeIn>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i
          return (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.06, ease: "easeOut" }}
              className={`rounded-2xl border transition-colors duration-300 ${
                isOpen
                  ? "bg-sky-950/20 border-sky-500/25"
                  : "bg-white/[0.03] border-white/8 hover:border-white/15"
              }`}
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left"
              >
                <span className="flex items-center gap-4">
                  <span className="text-xs font-medium text-sky-400/80">0{i + 1}</span>
                  <span className="font-medium text-white tracking-tight">{faq.question}</span>
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={isOpen ? "text-sky-400" : "text-white/40"}
                >
                  <ChevronDown className="w-5 h-5" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pl-14">
                      <p className="text-white/50 leading-relaxed">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
