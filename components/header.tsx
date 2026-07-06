"use client"

import { useState } from "react"
import { Zap, Menu, X, ArrowRight } from "lucide-react"
import Link from "next/link"
import { motion, AnimatePresence } from "motion/react"

const navLinks = [
  { href: "#about", label: "Chi Siamo" },
  { href: "#services", label: "Servizi" },
  { href: "#projects", label: "Progetti" },
  { href: "#faq", label: "FAQ" },
]

function Logo({ size = "text-xl" }: { size?: string }) {
  return (
    <Link href="/" className="flex items-center gap-0.5">
      <span className={`font-heading font-bold ${size} tracking-tight text-white`}>iFA</span>
      <Zap className="w-[1.1em] h-[1.1em] text-sky-400 fill-sky-400 -mx-0.5" />
      <span className={`font-heading font-bold ${size} tracking-tight text-white`}>T</span>
      <span className={`font-heading font-bold ${size} tracking-tight text-sky-400 ml-0.5`}>Media</span>
    </Link>
  )
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full py-4 px-6 md:px-12 lg:px-20 sticky top-0 z-50 bg-background/70 backdrop-blur-xl border-b border-white/8"
    >
      <nav className="flex items-center justify-between max-w-6xl mx-auto">
        <Logo />

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-white/60 hover:text-white transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-gray-950 px-4 py-2.5 rounded-full text-sm font-semibold transition-colors duration-200"
          >
            Contattaci
            <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Apri menu"
            className="md:hidden p-2 rounded-full text-white/80 hover:bg-white/5 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="md:hidden overflow-hidden"
          >
            <div className="max-w-6xl mx-auto py-5 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 text-base font-medium text-white/80 hover:text-sky-400 transition-colors border-b border-white/8"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4">
                <Link
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-400 text-gray-950 px-6 py-3 rounded-full text-sm font-semibold w-full transition-colors"
                >
                  Contattaci
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
