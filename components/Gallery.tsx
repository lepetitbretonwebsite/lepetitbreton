"use client";

import { motion } from "framer-motion";

type Tile = { src: string; alt: string; span: string };

const tiles: Tile[] = [
  {
    src: "/sale/crepe3.png",
    alt: "Galette saumon fumé, chèvre et citron — Lagertha",
    span: "md:col-span-2 md:row-span-2 aspect-square md:aspect-auto",
  },
  {
    src: "/sale/crepe1.png",
    alt: "Galette normande — chèvre, pommes caramélisées, salade",
    span: "aspect-[4/5]",
  },
  {
    src: "/sale/crepe2.png",
    alt: "Galette à l'andouille de Guéméné",
    span: "aspect-square",
  },
  {
    src: "/sucre/crepe5.png",
    alt: "Crêpe Pom'Salidou — caramel beurre salé maison, pommes caramélisées",
    span: "aspect-[4/5]",
  },
  {
    src: "/sucre/crepe4.png",
    alt: "Crêpe chocolat et caramel maison",
    span: "aspect-square",
  },
  {
    src: "/etablissement/etablissement2.png",
    alt: "Salle du Petit Breton — une atmosphère chaleureuse et conviviale",
    span: "md:col-span-2 aspect-[16/10]",
  },
];

export default function Gallery() {
  return (
    <section
      id="ambiance"
      className="relative py-24 md:py-36 bg-beige overflow-hidden"
    >
      <div className="absolute inset-0 bg-paper opacity-40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="divider-ornament mb-6">L'ambiance</span>
          <h2 className="font-display text-navy text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tightest font-medium">
            L'air sent le beurre fondu
            <span className="italic font-light text-rustic">
              {" "}
              et le feu de bois.
            </span>
          </h2>
          <p className="mt-6 font-serif italic text-chocolate/75 text-lg leading-relaxed">
            Des tables en bois patiné, des bougies le soir, et le doux raclement
            du rozell sur le billig. Une parenthèse bretonne au cœur de Paris.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[minmax(180px,auto)] gap-3 md:gap-4">
          {tiles.map((tile, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.8,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`relative overflow-hidden rounded-sm shadow-card group ${tile.span}`}
            >
              <img
                src={tile.src}
                alt={tile.alt}
                className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-chocolate/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.figure>
          ))}
        </div>

        <div className="mt-14 text-center">
          <p className="font-hand text-2xl text-rustic">
            « Comme à la maison, en mieux. »
          </p>
        </div>
      </div>
    </section>
  );
}
