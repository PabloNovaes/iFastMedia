"use client"

import { useState } from "react"
import { Search, Zap, Menu, X } from "lucide-react"
import Link from "next/link"
import { motion, AnimatePresence } from "motion/react"

const navLinks = [
  { href: "#about", label: "Chi Siamo" },
  { href: "#services", label: "Servizi" },
  { href: "#pricing", label: "Prezzi" },
  { href: "#projects", label: "Progetti" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full py-4 px-6 md:px-12 lg:px-20 sticky top-0 z-50 bg-background/80 backdrop-blur-md"
    >
      <nav className="flex items-center justify-between max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-0.5">
          <span className="font-bold text-xl tracking-tight text-foreground">i</span>
          <span className="font-bold text-xl tracking-tight text-foreground">FA</span>
          <Zap className="w-5 h-5 text-[#22B8CF] fill-[#22B8CF] -mx-0.5" />
          <span className="font-bold text-xl tracking-tight text-foreground">T</span>
          <span className="font-bold text-xl tracking-tight text-[#22B8CF] ml-0.5">Media</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, index) => (
            <motion.div
              key={link.href}
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Link 
                href={link.href} 
                className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 hover:bg-muted rounded-full transition-colors"
          >
            <Search className="w-4 h-4" />
          </motion.button>
          
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Link
              href="#contact"
              className="hidden sm:flex items-center gap-2 bg-foreground text-background px-4 py-2.5 rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors"
            >
              Contattaci
              <span className="text-xs">→</span>
            </Link>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-muted rounded-full transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </motion.button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden overflow-hidden"
          >
            <div className="max-w-7xl mx-auto py-6 space-y-4">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-3 text-lg font-medium text-foreground hover:text-[#22B8CF] transition-colors border-b border-border"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.2 }}
                className="pt-4"
              >
                <Link
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center gap-2 bg-[#22B8CF] text-white px-6 py-3 rounded-full text-sm font-medium w-full justify-center"
                >
                  Contattaci
                  <span>→</span>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
