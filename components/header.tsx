"use client";

import { ArrowUpRight, Menu, X, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "#about", label: "Chi Siamo" },
  { href: "#process", label: "Come Lavoriamo" },
  { href: "#services", label: "Servizi" },
  { href: "#sectors", label: "Settori" },
  { href: "#faq", label: "FAQ" },
];

export function Header({ variant = "overlay" }: { variant?: "overlay" | "static" }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={
        variant === "overlay"
          ? "absolute top-0 inset-x-0 z-50 p-4 sm:p-6 md:p-8 md:pt-4 md:pr-4"
          : "relative z-50 bg-neutral-950 border-b border-white/5 p-4"
      }>
      <nav className="grid grid-cols-[auto_1fr_auto] items-center max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-0.5">
          <Zap className="w-5 h-5 scale-y-150 -mx-0.5 text-primary fill-primary" />
        </Link>

        <div className="hidden md:flex items-center justify-center gap-5 lg:gap-8 min-w-0 px-4">
          {navLinks.map((link, index) => (
            <motion.div
              key={link.href}
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}>
              <Link
                href={link.href}
                className="text-sm tracking-wide text-white/70 hover:text-white transition-colors duration-300 whitespace-nowrap">
                {link.label}
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center justify-end gap-2">
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}>
            <Link
              href="#contact"
              className="hidden sm:flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-medium bg-white border border-transparent text-gray-950 hover:bg-white/90 transition-colors duration-300">
              Consulenza Gratuita
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Apri il menu di navigazione"
            aria-expanded={mobileMenuOpen}
            className="md:hidden flex items-center justify-center w-11 h-11 rounded-full bg-primary text-white shadow-lg shadow-primary/40 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/50 transition-all duration-300">
            <Menu className="w-5 h-5" />
          </motion.button>
        </div>
      </nav>

      {/* Full-screen Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            className="md:hidden fixed inset-0 z-[60] bg-background flex flex-col">
            <div className="flex items-center justify-between px-6 py-4">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-0.5">
                <span className="font-bold text-xl tracking-tight text-foreground">
                  Web
                </span>
                <span className="font-bold text-xl tracking-tight text-foreground">
                  Fa
                </span>
                <Zap className="w-5 h-5 -mx-0.5 text-primary fill-primary" />
                <span className="font-bold text-xl tracking-tight text-foreground">
                  t
                </span>
                <span className="font-bold text-xl tracking-tight ml-0.5 text-primary">
                  Agency
                </span>
              </Link>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Chiudi il menu di navigazione"
                className="flex items-center justify-center w-11 h-11 -mr-2 rounded-full text-foreground hover:bg-foreground/5 transition-colors duration-300">
                <X className="w-6 h-6" />
              </motion.button>
            </div>

            <nav className="flex-1 flex flex-col justify-center px-6">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ x: -24, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.05 + index * 0.05 }}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="group flex items-center justify-between py-4 text-3xl font-bold tracking-tight text-foreground border-b border-foreground/10">
                    {link.label}
                    <ArrowUpRight className="w-6 h-6 text-foreground/25 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="p-6">
              <Link
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white py-4 rounded-full text-base font-semibold w-full transition-colors duration-300">
                Consulenza Gratuita
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
