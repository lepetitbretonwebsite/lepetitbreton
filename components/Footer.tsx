"use client";

import { Facebook, Instagram, MapPin, Phone, Mail, type LucideIcon } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-navy text-cream overflow-hidden">
      <div className="breton-strip h-1 w-full opacity-80" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-full bg-butter/15 text-butter flex items-center justify-center">
                <svg
                  viewBox="0 0 40 40"
                  className="w-7 h-7"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="20"
                    cy="20"
                    r="14"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M11 20 Q 20 11 29 20 Q 20 29 11 20 Z"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <circle cx="20" cy="20" r="2" fill="currentColor" />
                </svg>
              </div>
              <div>
                <p className="font-display text-2xl">Le Petit Breton</p>
                <p className="font-serif italic text-cream/60 text-sm">
                  Crêperie traditionnelle · Paris 15
                </p>
              </div>
            </div>
            <p className="text-cream/70 text-sm leading-relaxed max-w-md">
              Galettes au blé noir, crêpes au caramel beurre salé et cidre
              fermier. Un coin de Bretagne dans le 15ème arrondissement, depuis
              plus de vingt ans.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <SocialLink
                href="https://www.instagram.com/le_petit_breton_paris15/"
                label="Instagram"
                Icon={Instagram}
              />
              <SocialLink
                href="https://facebook.com"
                label="Facebook"
                Icon={Facebook}
              />
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="font-display text-lg mb-5 text-butter">Contact</p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3 text-cream/80">
                <MapPin className="w-4 h-4 text-butter mt-0.5 shrink-0" />
                <span>
                  5 Boulevard Victor
                  <br />
                  75015 Paris
                </span>
              </li>
              <li>
                <a
                  href="tel:+33984691621"
                  className="flex items-center gap-3 text-cream/80 hover:text-butter transition-colors cursor-pointer"
                >
                  <Phone className="w-4 h-4 text-butter" />
                  09 84 69 16 21
                </a>
              </li>
              <li>
                <a
                  href="mailto:bonjour@lepetitbreton.fr"
                  className="flex items-center gap-3 text-cream/80 hover:text-butter transition-colors cursor-pointer break-all"
                >
                  <Mail className="w-4 h-4 text-butter" />
                  bonjour@lepetitbreton.fr
                </a>
              </li>
            </ul>
          </div>

          {/* Nav */}
          <div>
            <p className="font-display text-lg mb-5 text-butter">Découvrir</p>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: "#about", label: "L'adresse" },
                { href: "#menu", label: "La carte" },
                { href: "#ambiance", label: "Ambiance" },
                { href: "#reviews", label: "Avis" },
                { href: "#location", label: "Nous trouver" },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-cream/80 hover:text-butter transition-colors cursor-pointer"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-cream/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-cream/50">
          <p>© {year} Le Petit Breton — Tous droits réservés.</p>
          <p className="font-hand text-base text-butter/80">
            Fait avec amour, à Paris.
          </p>
          <div className="flex items-center gap-5">
            <a
              href="#"
              className="hover:text-cream transition-colors cursor-pointer"
            >
              Mentions légales
            </a>
            <a
              href="#"
              className="hover:text-cream transition-colors cursor-pointer"
            >
              Confidentialité
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  Icon,
}: {
  href: string;
  label: string;
  Icon: LucideIcon;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center text-cream/80 hover:bg-butter hover:text-navy hover:border-butter transition-all duration-300 cursor-pointer"
    >
      <Icon className="w-4 h-4" strokeWidth={1.8} />
    </a>
  );
}
