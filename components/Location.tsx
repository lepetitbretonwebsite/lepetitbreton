"use client";

import { motion } from "framer-motion";
import { Clock, MapPin, Phone, Mail, Calendar, Instagram } from "lucide-react";

const hours = [
  { day: "Lundi", time: "10h00 – 23h00" },
  { day: "Mardi", time: "10h00 – 23h00" },
  { day: "Mercredi", time: "10h00 – 23h00" },
  { day: "Jeudi", time: "10h00 – 23h00" },
  { day: "Vendredi", time: "10h00 – 23h00" },
  { day: "Samedi", time: "10h30 – 23h00" },
  { day: "Dimanche", time: "10h30 – 22h30" },
];

const todayIndex = () => {
  // Monday = 0 ... Sunday = 6 (to match array)
  const d = new Date().getDay();
  return d === 0 ? 6 : d - 1;
};

export default function Location({ onOpenReservation }: { onOpenReservation: () => void }) {
  const today = todayIndex();

  return (
    <section
      id="location"
      className="relative py-24 md:py-36 bg-cream overflow-hidden"
    >
      <div className="absolute inset-0 bg-paper opacity-50 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="divider-ornament mb-6">Nous trouver</span>
          <h2 className="font-display text-navy text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tightest font-medium">
            À deux pas du parc{" "}
            <span className="italic font-light text-rustic">Suzanne-Lenglen.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="lg:col-span-3 rounded-sm overflow-hidden shadow-warm border border-beige-dark/50 relative aspect-[4/3] lg:aspect-auto lg:min-h-[520px]"
          >
            <iframe
              title="Carte — Le Petit Breton, 5 Boulevard Victor, Paris 15"
              src="https://www.google.com/maps?q=5+Boulevard+Victor,+75015+Paris&output=embed"
              className="absolute inset-0 w-full h-full grayscale-[20%] contrast-[0.95]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>

          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            {/* Address card */}
            <div className="bg-navy text-cream p-7 md:p-8 rounded-sm shadow-card">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-butter/20 text-butter flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" strokeWidth={1.8} />
                </div>
                <div>
                  <p className="text-butter text-xs tracking-[0.3em] uppercase mb-2">
                    L'adresse
                  </p>
                  <p className="font-display text-2xl leading-tight">
                    5 Boulevard Victor
                  </p>
                  <p className="font-serif italic text-cream/80 mt-1">
                    75015 Paris · Métro Balard (ligne 8)
                  </p>
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=5+Boulevard+Victor+75015+Paris"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm text-butter hover:text-cream transition-colors cursor-pointer underline underline-offset-4 decoration-butter/40"
                  >
                    Itinéraire Google Maps →
                  </a>
                </div>
              </div>
            </div>

            {/* Hours card */}
            <div className="bg-white/60 backdrop-blur-sm border border-beige-dark/40 p-7 rounded-sm">
              <div className="flex items-center gap-3 mb-5">
                <Clock className="w-5 h-5 text-rustic" strokeWidth={1.8} />
                <p className="font-display text-xl text-navy">Horaires</p>
              </div>
              <ul className="text-sm">
                {hours.map((h, i) => (
                  <li
                    key={h.day}
                    className={`flex items-center justify-between py-2 border-b border-chocolate/10 last:border-0 ${
                      i === today
                        ? "text-rustic font-medium"
                        : "text-chocolate/80"
                    }`}
                  >
                    <span className="font-medium tracking-wide">
                      {h.day}
                      {i === today && (
                        <span className="ml-2 inline-block w-1.5 h-1.5 rounded-full bg-rustic align-middle" />
                      )}
                    </span>
                    <span className="font-serif tabular-nums">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTAs */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href="tel:+33984691621"
                className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full bg-rustic text-cream font-medium hover:bg-rustic/90 transition-colors cursor-pointer shadow-card"
              >
                <Phone className="w-4 h-4" />
                09 84 69 16 21
              </a>
              <button
                onClick={onOpenReservation}
                className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full bg-butter text-navy font-medium hover:bg-butter-light transition-colors cursor-pointer shadow-card"
              >
                <Calendar className="w-4 h-4" />
                Réserver
              </button>
            </div>

            <a
              href="mailto:bonjour@lepetitbreton.fr"
              className="inline-flex items-center gap-2 text-chocolate/70 hover:text-rustic transition-colors text-sm cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              bonjour@lepetitbreton.fr
            </a>

            <a
              href="https://www.instagram.com/le_petit_breton_paris15/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-chocolate/70 hover:text-rustic transition-colors text-sm cursor-pointer"
            >
              <Instagram className="w-4 h-4" />
              @le_petit_breton_paris15
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
