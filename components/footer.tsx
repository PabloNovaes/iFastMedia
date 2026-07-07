"use client"

import Link from "next/link"
import { ArrowUpRight, Zap } from "lucide-react"
import { motion } from "motion/react"

const footerLinks = {
  menu: [
    { href: "#about", label: "Chi Siamo" },
    { href: "#process", label: "Come Lavoriamo" },
    { href: "#services", label: "Servizi" },
    { href: "#sectors", label: "Settori" },
    { href: "#faq", label: "FAQs" },
    { href: "#contact", label: "Contattaci" },
  ],
  services: [
    { href: "#services", label: "Siti Web" },
    { href: "#services", label: "Social Media Marketing" },
    { href: "#services", label: "Google & Meta Ads" },
    { href: "#services", label: "SEO" },
  ],
  social: [
    { href: "#", label: "Instagram", highlight: false },
    { href: "#", label: "Facebook", highlight: false },
    { href: "#", label: "LinkedIn", highlight: false },
    { href: "#", label: "TikTok", highlight: false },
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
              <span className="font-bold text-lg tracking-tight text-foreground">Web</span>
              <span className="font-bold text-lg tracking-tight text-foreground">Fa</span>
              <Zap className="w-4 h-4 text-primary fill-primary -mx-0.5" />
              <span className="font-bold text-lg tracking-tight text-foreground">t</span>
              <span className="font-bold text-lg tracking-tight text-primary ml-0.5">Agency</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Web Agency e Social Media Marketing Agency a Milano, specializzata in strategie digitali orientate alla crescita del business.
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="font-semibold text-foreground mb-4 tracking-tight">Menu</h3>
            <ul className="space-y-3">
              {footerLinks.menu.map((link) => (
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
                        ? "text-primary hover:text-primary/80"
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
            © WebFastAgency. Tutti i diritti riservati.
          </p>
          <p className="text-sm text-muted-foreground">
            Milano, Italia
          </p>
        </motion.div>
      </div>
    </motion.footer>
  )
}
