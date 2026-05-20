"use client";

import { motion } from "framer-motion";
import { ChevronDown, MapPin, UtensilsCrossed } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-chocolate"
    >
      <div className="absolute inset-0 animate-slow-zoom">
        <img
          src="/etablissement/etablissement1.png"
          alt="Façade du Petit Breton, crêperie au 5 Boulevard Victor Paris 15"
          className="w-full h-full object-cover object-top"
          loading="eager"
        />
      </div>

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(28,28,28,0.35) 0%, rgba(28,28,28,0.1) 30%, rgba(28,28,28,0.6) 65%, rgba(28,28,28,0.92) 100%)",
        }}
      />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_rgba(30,42,68,0.45)_100%)]" />

      <div className="relative z-10 h-full flex flex-col items-center justify-end pb-24 md:pb-32 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="divider-ornament text-butter mb-7"
        >
          Depuis 1998
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-cream text-[clamp(3rem,9vw,7.5rem)] leading-[0.95] tracking-tightest font-medium"
        >
          Le Petit
          <span className="italic font-light text-butter"> Breton</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-2xl font-serif italic text-cream/90 text-xl md:text-2xl leading-relaxed"
        >
          Crêperie traditionnelle bretonne
          <span className="font-sans not-italic mx-2 text-cream/60">·</span>
          Paris 15
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.75 }}
          className="mt-4 text-cream/70 text-sm tracking-[0.25em] uppercase"
        >
          Galettes de blé noir · Cidre fermier · Beurre de baratte
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.95 }}
          className="mt-12 flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4 sm:px-0"
        >
          <a
            href="#menu"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-butter text-navy font-medium tracking-wide hover:bg-butter-light transition-all duration-300 cursor-pointer shadow-warm"
          >
            <UtensilsCrossed className="w-4 h-4" strokeWidth={2.2} />
            Voir la carte
          </a>
          <a
            href="#location"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-cream/40 text-cream backdrop-blur-sm bg-white/5 font-medium tracking-wide hover:bg-cream hover:text-navy transition-all duration-300 cursor-pointer"
          >
            <MapPin className="w-4 h-4" strokeWidth={2.2} />
            Nous trouver
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream/70 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.4em] uppercase">Découvrir</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5" strokeWidth={1.5} />
        </motion.div>
      </motion.div>

      {/* Address pill */}
      <div className="absolute top-24 right-6 hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-cream/10 backdrop-blur-md border border-cream/20 text-cream text-xs tracking-wide">
        <MapPin className="w-3.5 h-3.5 text-butter" />
        5 Bd Victor · 75015 Paris
      </div>
    </section>
  );
}
