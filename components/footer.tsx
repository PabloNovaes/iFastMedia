import { Call02Icon, Clock01Icon, Location01Icon, Mail01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

const menu = [
  { href: "#about", label: "Chi Siamo" },
  { href: "#process", label: "Come Lavoriamo" },
  { href: "#services", label: "Servizi" },
  { href: "#sectors", label: "Settori" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contattaci" },
];
const social = ["Instagram", "Facebook", "LinkedIn", "TikTok"];

const contactInfo = [
  { icon: Call02Icon, label: "Telefono", value: "+39 02 5555 0134" },
  { icon: Mail01Icon, label: "Email", value: "hello@webfastagency.it" },
  { icon: Location01Icon, label: "Indirizzo", value: "Via Milano 20, 20100 Milano" },
  { icon: Clock01Icon, label: "Orari", value: "Lun-Ven: 9.00 - 18.30" },
];

export function Footer() {
  return (
    <footer className="w-full px-3 md:px-6 pb-3 md:pb-6">
      <div className="max-w-[1240px] mx-auto rounded-[32px] md:rounded-[44px] bg-ink text-white px-5 md:px-12 lg:px-16 pt-14 md:pt-20 pb-8 overflow-hidden">
        <div className="grid md:grid-cols-[1.3fr_1fr] gap-12 mb-14">
          <p className="text-2xl md:text-[34px] leading-[1.1] tracking-[-0.04em] max-w-md">
            La prossima grande novità per il tuo brand <span className="text-lime">inizia qui</span>.
          </p>
          <div className="grid grid-cols-2 gap-8">
            <ul className="space-y-3">
              {menu.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[15px] text-white/65 hover:text-lime transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="space-y-3">
              {social.map((l) => (
                <li key={l}>
                  <Link href="#" className="text-[15px] text-white/65 hover:text-lime transition-colors">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-t border-white/10">
          {contactInfo.map((c) => (
            <div key={c.label}>
              <div className="flex items-center gap-1.5 text-lime mb-2">
                <HugeiconsIcon icon={c.icon} className="w-3.5 h-3.5" />
                <span className="text-[11px] font-medium uppercase tracking-[0.12em]">{c.label}</span>
              </div>
              <p className="text-sm text-white/70 leading-snug">{c.value}</p>
            </div>
          ))}
        </div>

        <div aria-hidden className="select-none text-[24vw] md:text-[300px] leading-[0.8] tracking-[-0.06em] text-white/[0.06] -mx-2 mt-4 whitespace-nowrap">
          WebFast
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-white/10 text-sm text-white/40">
          <p>© WebFastAgency. Tutti i diritti riservati.</p>
          <p>Milano, Italia</p>
        </div>
      </div>
    </footer>
  );
}
