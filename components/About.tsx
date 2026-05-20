"use client";

import { motion } from "framer-motion";
import { Wheat, Flame, HandHeart } from "lucide-react";

const pillars = [
  {
    icon: Wheat,
    title: "Blé noir de Bretagne",
    text: "Une farine fermière sélectionnée auprès d'un producteur du Finistère. Pâte au repos, faite chaque matin.",
  },
  {
    icon: Flame,
    title: "Cuisson sur billig",
    text: "Galettes étalées au rozell, cuites sur plaque traditionnelle. Le geste se transmet depuis trois générations.",
  },
  {
    icon: HandHeart,
    title: "Beurre demi-sel",
    text: "Beurre de baratte de Guérande, caramels et chantillys maison. Tout est préparé sur place, à la main.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-36 bg-cream overflow-hidden"
    >
      {/* Subtle paper texture */}
      <div className="absolute inset-0 bg-paper opacity-70 pointer-events-none" />
      <div className="absolute inset-0 bg-linen-texture pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-24 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden shadow-warm">
              <img
                src="/etablissement/etablissement2.png"
                alt="Salle du Petit Breton — tables chaleureuses et bar en fond"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-chocolate/30 to-transparent" />
            </div>

            {/* Floating polaroid */}
            <motion.div
              initial={{ opacity: 0, rotate: -8, y: 40 }}
              whileInView={{ opacity: 1, rotate: -5, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, delay: 0.3 }}
              className="hidden md:block absolute -bottom-10 -right-6 w-52 bg-cream p-3 pb-10 shadow-warm"
            >
              <img
                src="/sucre/crepe4.png"
                alt="Crêpe chocolat et caramel maison"
                className="w-full aspect-square object-cover"
                loading="lazy"
              />
              <span className="absolute bottom-2 left-0 right-0 text-center font-hand text-chocolate/80 text-lg">
                fait maison
              </span>
            </motion.div>

            {/* Breton flag accent strip */}
            <div className="hidden lg:block absolute -left-6 top-12 w-2 h-40 breton-strip rounded-full" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1 }}
            className="order-1 lg:order-2"
          >
            <span className="divider-ornament mb-6">L'histoire</span>
            <h2 className="font-display text-navy text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tightest font-medium">
              Une crêperie bretonne{" "}
              <span className="italic font-light text-rustic">
                authentique.
              </span>
            </h2>

            <div className="mt-8 space-y-5 text-chocolate/85 text-[17px] leading-relaxed font-serif">
              <p>
                Au cœur du 15ème arrondissement, <em>Le Petit Breton</em> perpétue
                depuis plus de vingt ans la tradition des crêperies de l'Ouest.
                Une salle de quarante couverts, des nappes en lin écru, le bruit
                feutré du billig en cuisine, et l'odeur du beurre fondu qui
                réveille les souvenirs.
              </p>
              <p>
                Nos galettes sont étalées à la main avec une pâte au blé noir
                fermenté, comme on le fait encore dans les fermes du Pays Bigouden.
                Nos crêpes de froment, plus fines, plus dorées, accueillent un
                caramel beurre salé que l'on prépare chaque matin.
              </p>
              <p className="font-hand text-xl text-rustic">
                — Bienvenue chez nous.
              </p>
            </div>

            <div className="mt-12 grid sm:grid-cols-3 gap-6">
              {pillars.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.1 + i * 0.1 }}
                  className="group"
                >
                  <div className="w-11 h-11 rounded-full bg-navy/5 flex items-center justify-center text-navy mb-4 group-hover:bg-butter/20 transition-colors">
                    <p.icon className="w-5 h-5" strokeWidth={1.6} />
                  </div>
                  <h3 className="font-display text-lg text-navy mb-1.5">
                    {p.title}
                  </h3>
                  <p className="text-sm text-chocolate/70 leading-relaxed">
                    {p.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
