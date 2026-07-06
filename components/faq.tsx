"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"

const faqs = [
  {
    question: "Quali servizi offre la vostra agenzia?",
    answer: "Offriamo servizi completi di web design, sviluppo web, UI/UX design e brand design per aiutare le aziende a stabilire una forte presenza digitale."
  },
  {
    question: "Come può la vostra agenzia aiutare la mia azienda?",
    answer: "La nostra agenzia aiuta le aziende a crescere creando siti web straordinari, migliorando l'esperienza utente e sviluppando identità di brand forti che risuonano con il tuo pubblico target."
  },
  {
    question: "Qual è la vostra struttura dei prezzi?",
    answer: "Offriamo prezzi flessibili basati sulla portata e sui requisiti del progetto. Contattaci per un preventivo personalizzato in base alle tue esigenze specifiche."
  },
  {
    question: "Cosa vi distingue dalla concorrenza?",
    answer: "Il nostro impegno per l'eccellenza, l'attenzione ai dettagli e il focus sul fornire risultati misurabili ci distinguono. Trattiamo ogni progetto come una partnership."
  },
  {
    question: "Come vi tenete aggiornati sulle tendenze?",
    answer: "Il nostro team ricerca continuamente le tendenze del settore, partecipa a conferenze e si dedica allo sviluppo professionale per rimanere all'avanguardia nel design e nella tecnologia."
  }
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="w-full px-6 md:px-12 lg:px-20 py-16 md:py-24">
      <div className="max-w-3xl mx-auto">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-white border border-border rounded-full px-4 py-2 mb-8">
            <div className="w-2 h-2 bg-[#22B8CF] rounded-full" />
            <span className="text-xs font-medium tracking-widest uppercase">FAQs</span>
          </div>

          <h2 className="text-foreground">
            Domande Frequenti
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="border-b border-border"
            >
              <motion.button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between py-5 text-left group"
                whileHover={{ x: 3 }}
                transition={{ duration: 0.2 }}
              >
                <span className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground font-medium">0{index + 1}</span>
                  <span className="font-medium text-foreground tracking-tight group-hover:text-[#22B8CF] transition-colors">{faq.question}</span>
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-muted-foreground" />
                </motion.div>
              </motion.button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pb-5 pl-10">
                      <p className="text-muted-foreground">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
