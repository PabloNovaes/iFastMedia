"use client"

import Link from "next/link"
import { ArrowUpRight, Zap } from "lucide-react"
import { FadeIn } from "@/components/fade-in"

const footerLinks = {
  menu: [
    { href: "#about", label: "Chi Siamo" },
    { href: "#projects", label: "Progetti" },
    { href: "#services", label: "Servizi" },
    { href: "#faq", label: "FAQ" },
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

function Column({
  title,
  links,
}: {
  title: string
  links: { href: string; label: string; highlight?: boolean }[]
}) {
  return (
    <div>
      <h3 className="font-heading font-bold text-white mb-4 tracking-tight text-sm uppercase tracking-[0.14em]">
        {title}
      </h3>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className={`text-sm transition-colors duration-200 inline-flex items-center gap-1 group ${
                link.highlight ? "text-sky-400 hover:text-sky-300" : "text-white/50 hover:text-white"
              }`}
            >
              {link.label}
              <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="w-full px-6 pt-16 pb-10 mx-auto max-w-6xl border-t border-white/8">
      <FadeIn>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-0.5 mb-4">
              <span className="font-heading font-bold text-lg tracking-tight text-white">iFA</span>
              <Zap className="w-4 h-4 text-sky-400 fill-sky-400 -mx-0.5" />
              <span className="font-heading font-bold text-lg tracking-tight text-white">T</span>
              <span className="font-heading font-bold text-lg tracking-tight text-sky-400 ml-0.5">Media</span>
            </Link>
            <p className="text-sm text-white/45 leading-relaxed max-w-xs">
              Siamo un team di professionisti creativi dedicati ad aiutare le aziende a prosperare
              nel mercato competitivo di oggi.
            </p>
          </div>

          <Column title="Menu" links={footerLinks.menu} />
          <Column title="Progetti" links={footerLinks.projects} />
          <Column title="Social" links={footerLinks.social} />
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/8">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} iFastMedia |{" "}
            <Link href="#" className="hover:text-white transition-colors underline underline-offset-4">
              Licenze
            </Link>
          </p>
          <p className="text-sm text-white/40">Progettato con cura in Italia</p>
        </div>
      </FadeIn>
    </footer>
  )
}
