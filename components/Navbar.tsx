"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "#about", label: "L'adresse" },
  { href: "#menu", label: "La carte" },
  { href: "#ambiance", label: "Ambiance" },
  { href: "#reviews", label: "Avis" },
  { href: "#location", label: "Nous trouver" },
];

export default function Navbar({ onOpenReservation }: { onOpenReservation: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/95 backdrop-blur-md shadow-[0_2px_30px_-10px_rgba(30,42,68,0.25)] border-b border-beige-dark/40"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between h-20">
        <a
          href="#top"
          aria-label="Le Petit Breton — Accueil"
          className="flex items-center gap-3 group"
        >
          <Logo scrolled={scrolled} />
          <div className="flex flex-col leading-none">
            <span
              className={`font-display text-xl md:text-2xl font-semibold tracking-tightest transition-colors ${
                scrolled ? "text-navy" : "text-cream"
              }`}
            >
              Le Petit Breton
            </span>
            <span
              className={`font-serif italic text-[11px] md:text-xs tracking-[0.18em] uppercase mt-1 transition-colors ${
                scrolled ? "text-chocolate/70" : "text-cream/80"
              }`}
            >
              Crêperie · Paris 15
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium tracking-wide transition-colors cursor-pointer hover:text-butter ${
                scrolled ? "text-chocolate" : "text-cream"
              }`}
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={onOpenReservation}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-navy text-cream text-sm font-medium hover:bg-rustic transition-colors cursor-pointer shadow-card"
          >
            <Phone className="w-4 h-4" strokeWidth={2} />
            Réserver
          </button>
        </nav>

        <button
          aria-label="Ouvrir le menu"
          onClick={() => setOpen(true)}
          className={`lg:hidden p-2 rounded-full transition-colors cursor-pointer ${
            scrolled ? "text-navy hover:bg-beige" : "text-cream hover:bg-white/10"
          }`}
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-navy text-cream lg:hidden"
          >
            <div className="flex items-center justify-between h-20 px-5 border-b border-cream/15">
              <span className="font-display text-2xl">Le Petit Breton</span>
              <button
                aria-label="Fermer le menu"
                onClick={() => setOpen(false)}
                className="p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <motion.nav
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.06 } },
              }}
              className="flex flex-col gap-2 px-6 py-10"
            >
              {links.map((l) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  variants={{
                    hidden: { opacity: 0, x: -16 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  className="font-display text-4xl py-3 border-b border-cream/10 hover:text-butter transition-colors cursor-pointer"
                >
                  {l.label}
                </motion.a>
              ))}
              <motion.button
                variants={{
                  hidden: { opacity: 0, x: -16 },
                  visible: { opacity: 1, x: 0 },
                }}
                onClick={() => { setOpen(false); onOpenReservation(); }}
                className="mt-8 inline-flex items-center justify-center gap-2 py-4 rounded-full bg-butter text-navy font-medium hover:bg-butter-light transition-colors cursor-pointer"
              >
                <Phone className="w-5 h-5" />
                Réserver une table
              </motion.button>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Logo({ scrolled }: { scrolled: boolean }) {
  return (
    <div
      className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-500 ${
        scrolled
          ? "bg-navy text-butter"
          : "bg-cream/10 backdrop-blur-sm text-butter border border-cream/30"
      }`}
    >
      <svg
        viewBox="0 0 40 40"
        className="w-7 h-7"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle
          cx="20"
          cy="20"
          r="14"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M11 20 Q 20 11 29 20 Q 20 29 11 20 Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="none"
        />
        <circle cx="20" cy="20" r="2" fill="currentColor" />
      </svg>
    </div>
  );
}
