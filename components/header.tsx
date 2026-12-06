"use client";

import { ArrowUpRight01Icon, Cancel01Icon, Menu01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { PillLink } from "@/components/ui/pill-link";

const navLinks = [
  { href: "#about", label: "Chi Siamo" },
  { href: "#process", label: "Come Lavoriamo" },
  { href: "#services", label: "Servizi" },
  { href: "#sectors", label: "Settori" },
  { href: "#faq", label: "FAQ" },
];

function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 ${className}`}>
      <span className="grid place-items-center w-8 h-8 rounded-[10px] bg-ink">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M3 4h10M3 8h7M3 12h4" stroke="#22B8CF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </span>
      <span className="text-[17px] font-medium tracking-[-0.03em] text-ink">
        WebFast<span className="text-ink/40">.agency</span>
      </span>
    </Link>
  );
}

const EASE = [0.76, 0, 0.24, 1] as const;

function MobileHeader() {
  const [open, setOpen] = useState(false);
  const [vh, setVh] = useState(800);

  const toggle = useCallback(() => {
    setVh(window.innerHeight);
    setOpen((o) => !o);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }), 450);
  };

  return (
    <motion.header
      initial={{ top: 12, left: 12, right: 12, height: 56, borderRadius: 28, y: -20, opacity: 0 }}
      animate={{
        top: open ? 0 : 12,
        left: open ? 0 : 12,
        right: open ? 0 : 12,
        height: open ? vh : 56,
        borderRadius: open ? 0 : 28,
        y: 0,
        opacity: 1,
        backgroundColor: open ? "rgba(255,255,255,1)" : "rgba(255,255,255,0.85)",
        boxShadow: open ? "0 0 0 rgba(14,20,17,0)" : "0 8px 30px -12px rgba(14,20,17,0.18)",
        borderColor: open ? "rgba(228,230,226,0)" : "rgba(228,230,226,1)",
      }}
      transition={{ duration: 0.7, ease: EASE }}
      className="md:hidden fixed z-[60] overflow-hidden border backdrop-blur-xl flex flex-col">
      {/* faixa de destaque que cresce junto com o painel */}
      <motion.span
        aria-hidden
        initial={false}
        animate={{ scaleX: open ? 1 : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.6, ease: EASE, delay: open ? 0.25 : 0 }}
        className="absolute top-0 inset-x-0 h-[3px] bg-lime origin-left"
      />

      <motion.div
        initial={false}
        animate={{
          height: open ? 72 : 56,
          paddingLeft: open ? 20 : 16,
          paddingRight: open ? 20 : 8,
        }}
        transition={{ duration: 0.7, ease: EASE }}
        className="shrink-0 flex items-center justify-between">
        <Logo />
        <motion.button
          onClick={toggle}
          aria-label={open ? "Chiudi il menu di navigazione" : "Apri il menu di navigazione"}
          aria-expanded={open}
          initial={false}
          animate={{ backgroundColor: open ? "#f3f4f1" : "#0e1411", color: open ? "#0e1411" : "#ffffff" }}
          transition={{ duration: 0.4 }}
          whileTap={{ scale: 0.92 }}
          className="relative grid place-items-center w-10 h-10 rounded-full">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? "x" : "m"}
              initial={{ rotate: open ? -90 : 90, opacity: 0, scale: 0.6 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: open ? 90 : -90, opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.2 }}
              className="grid place-items-center">
              <HugeiconsIcon icon={open ? Cancel01Icon : Menu01Icon} className="w-5 h-5" />
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            role="dialog"
            aria-modal="true"
            className="flex-1 flex flex-col border-t border-line">
            <nav className="flex-1 flex flex-col justify-center px-5">
              {navLinks.map((l, i) => (
                <div key={l.href} className="relative overflow-hidden">
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.3 + i * 0.07 }}>
                    <Link
                      href={l.href}
                      onClick={go(l.href)}
                      className="flex items-center justify-between py-4 text-[34px] leading-none tracking-[-0.04em]">
                      <span className="flex items-baseline gap-3">
                        <span className="text-xs tabular-nums text-ink/35 tracking-normal">0{i + 1}</span>
                        {l.label}
                      </span>
                      <HugeiconsIcon icon={ArrowUpRight01Icon} className="w-6 h-6 text-ink/30" />
                    </Link>
                  </motion.div>
                  <motion.span
                    aria-hidden
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.35 + i * 0.07 }}
                    className="absolute bottom-0 inset-x-0 h-px bg-line origin-left"
                  />
                </div>
              ))}
            </nav>

            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.65 }}
              className="p-5 pb-8 flex flex-col gap-4">
              <div onClick={go("#contact")}>
                <PillLink href="#contact" className="w-full justify-center">
                  Consulenza Gratuita
                </PillLink>
              </div>
              <div className="flex items-center justify-between text-xs text-ink/45">
                <span>hello@webfastagency.it</span>
                <span>Milano, Italia</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export function Header() {
  return (
    <>
      <MobileHeader />

      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="hidden md:block fixed top-4 inset-x-0 z-50 px-6">
        <nav className="mx-auto max-w-6xl flex items-center justify-between h-[60px] rounded-full bg-white/85 backdrop-blur-xl border border-line pl-5 pr-2 shadow-[0_8px_30px_-12px_rgba(14,20,17,0.18)]">
          <Logo />

          <div className="flex items-center gap-1">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="px-3.5 py-2 rounded-full text-sm text-ink/65 hover:text-ink hover:bg-paper transition-colors">
                {l.label}
              </Link>
            ))}
          </div>

          <PillLink href="#contact" size="sm">
            Consulenza Gratuita
          </PillLink>
        </nav>
      </motion.header>
    </>
  );
}
