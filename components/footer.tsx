"use client"

import Link from "next/link"
import { ArrowUpRight, Zap } from "lucide-react"
import { motion } from "motion/react"

const footerLinks = {
  services: [
    { href: "#about", label: "Chi Siamo" },
    { href: "#projects", label: "Progetti" },
    { href: "#pricing", label: "Prezzi" },
    { href: "#faq", label: "FAQs" },
    { href: "#contact", label: "Contattaci" },
  ],
  projects: [
    { href: "#", label: "GreenLeaf" },
    { href: "#", label: "Sunrise Resort" },
    { href: "#", label: "Urban Studio" },
  ],
  social: [
    { href: "#", label: "Facebook", highlight: false },
    { href: "#", label: "Instagram", highlight: false },
    { href: "#", label: "Twitter/X", highlight: true },
    { href: "#", label: "LinkedIn", highlight: false },
  ],
}

export function Footer() {
  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="w-full px-6 md:px-12 lg:px-20 py-12 border-t border-border"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/" className="flex items-center gap-0.5 mb-4">
              <span className="font-bold text-lg tracking-tight text-foreground">i</span>
              <span className="font-bold text-lg tracking-tight text-foreground">FA</span>
              <Zap className="w-4 h-4 text-[#22B8CF] fill-[#22B8CF] -mx-0.5" />
              <span className="font-bold text-lg tracking-tight text-foreground">T</span>
              <span className="font-bold text-lg tracking-tight text-[#22B8CF] ml-0.5">Media</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Siamo un team di professionisti creativi dedicati ad aiutare le aziende a prosperare nel mercato competitivo di oggi.
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="font-semibold text-foreground mb-4 tracking-tight">Servizi</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href} 
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="font-semibold text-foreground mb-4 tracking-tight">Progetti</h3>
            <ul className="space-y-3">
              {footerLinks.projects.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href} 
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="font-semibold text-foreground mb-4 tracking-tight">Social</h3>
            <ul className="space-y-3">
              {footerLinks.social.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href} 
                    className={`text-sm transition-colors duration-200 flex items-center gap-1 group ${
                      link.highlight 
                        ? "text-[#22B8CF] hover:text-[#1DA3B8]" 
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-border"
        >
          <p className="text-sm text-muted-foreground mb-4 md:mb-0">
            © Template by iFastMedia | <Link href="#" className="underline hover:text-foreground transition-colors">Licenze</Link>
          </p>
          <p className="text-sm text-muted-foreground">
            Realizzato con Framer
          </p>
        </motion.div>
      </div>
    </motion.footer>
  )
}
