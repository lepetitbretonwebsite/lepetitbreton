"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wheat,
  Cookie,
  Wine,
  Sparkles,
  Salad,
  EggFried,
  CalendarHeart,
  Check,
  IceCream,
  GlassWater,
} from "lucide-react";
import {
  boissonsGroups,
  crepesGroups,
  galettesGroups,
  galettesSupplements,
  salades,
  omelettesTiers,
  omelettesIngredients,
  formules,
  glacesGroups,
  glacesParfums,
  wines,
  barGroups,
  type MenuGroup,
  type MenuItem,
  type Wine as WineType,
} from "@/lib/data";

type TabId =
  | "galettes"
  | "crepes"
  | "glaces"
  | "salades"
  | "omelettes"
  | "formules"
  | "boissons"
  | "vins";

const tabs: {
  id: TabId;
  label: string;
  sub: string;
  icon: typeof Wheat;
}[] = [
  { id: "galettes", label: "Galettes", sub: "Blé noir fermier", icon: Wheat },
  { id: "crepes", label: "Crêpes", sub: "Froment & beurre demi-sel", icon: Cookie },
  { id: "glaces", label: "Glaces", sub: "Coupes & boules", icon: IceCream },
  { id: "salades", label: "Salades", sub: "Fraîcheur du jour", icon: Salad },
  { id: "omelettes", label: "Omelettes", sub: "À la commande", icon: EggFried },
  { id: "formules", label: "Formules", sub: "Brunch & midi", icon: CalendarHeart },
  { id: "boissons", label: "Boissons", sub: "Cidres, bières, cafés", icon: GlassWater },
  { id: "vins", label: "Vins & Cocktails", sub: "La carte du bar", icon: Wine },
];

export default function MenuSection() {
  const [active, setActive] = useState<TabId>("galettes");
  const current = tabs.find((t) => t.id === active)!;

  return (
    <section
      id="menu"
      className="relative py-24 md:py-36 bg-navy text-cream overflow-hidden"
    >
      <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-butter/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-[520px] h-[520px] rounded-full bg-rustic/15 blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 md:px-10">
        <div className="text-center max-w-3xl mx-auto">
          <span className="divider-ornament mb-6 text-butter">La carte</span>
          <h2 className="font-display text-cream text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tightest font-medium">
            Une cuisine de tradition,
            <span className="italic font-light text-butter"> servie avec amour.</span>
          </h2>
          <p className="mt-6 font-serif italic text-cream/70 text-lg leading-relaxed">
            Tous nos plats sont préparés à la commande, à partir de produits frais
            et d'origine vérifiée. La carte évolue avec les saisons.
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-14 flex flex-wrap justify-center gap-2 md:gap-2.5">
          {tabs.map((t) => {
            const isActive = active === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                aria-pressed={isActive}
                className={`group inline-flex items-center gap-2.5 px-4 md:px-5 py-3 rounded-full text-sm font-medium tracking-wide transition-all duration-300 cursor-pointer border ${
                  isActive
                    ? "bg-butter text-navy border-butter shadow-warm"
                    : "bg-white/5 text-cream/80 border-cream/15 hover:border-butter/40 hover:text-cream"
                }`}
              >
                <t.icon className="w-4 h-4" strokeWidth={1.8} />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Card */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="bg-cream text-charcoal rounded-sm shadow-warm overflow-hidden"
            >
              {/* Header */}
              <div className="px-6 md:px-12 pt-10 md:pt-14 pb-6 border-b border-chocolate/10 flex flex-col md:flex-row md:items-end md:justify-between gap-3">
                <div>
                  <p className="text-rustic text-xs tracking-[0.3em] uppercase mb-2">
                    {current.sub}
                  </p>
                  <h3 className="font-display text-navy text-3xl md:text-4xl tracking-tightest">
                    {current.label}
                  </h3>
                </div>
                <p className="font-hand text-rustic/90 text-xl">
                  prix en euros, taxes incluses
                </p>
              </div>

              {/* Body */}
              <div className="px-6 md:px-12 py-10 md:py-14">
                {active === "galettes" && (
                  <>
                    <GroupedItems groups={galettesGroups} />
                    <Supplements />
                  </>
                )}
                {active === "crepes" && <GroupedItems groups={crepesGroups} />}
                {active === "glaces" && <GlacesBlock />}
                {active === "salades" && (
                  <ItemsGrid items={salades} columns={2} />
                )}
                {active === "omelettes" && <OmelettesBlock />}
                {active === "formules" && <FormulesBlock />}
                {active === "boissons" && (
                  <GroupedItems groups={boissonsGroups} />
                )}
                {active === "vins" && <VinsBlock />}
              </div>

              {/* Footer note */}
              <div className="px-6 md:px-12 py-6 bg-beige/40 border-t border-chocolate/10 text-center text-chocolate/70 text-sm font-serif italic">
                {footerNote(active)}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Allergens row */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-cream/60 text-xs tracking-wide">
          <span className="inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-butter" />
            Allergènes communiqués sur demande
          </span>
          <span className="hidden sm:block w-px h-4 bg-cream/20" />
          <span>Menu enfant disponible — 9,50 €</span>
          <span className="hidden sm:block w-px h-4 bg-cream/20" />
          <span>Options sans gluten sur demande</span>
        </div>
      </div>
    </section>
  );
}

function footerNote(id: TabId) {
  switch (id) {
    case "galettes":
      return "Toutes nos galettes sont préparées avec une pâte au blé noir 100% bretonne.";
    case "crepes":
      return "Caramel beurre salé, chantilly et confitures faits maison chaque jour.";
    case "glaces":
      return "Glaces et sorbets artisanaux — fournisseur français sélectionné.";
    case "salades":
      return "Salades servies en plat principal, accompagnées d'une vinaigrette maison.";
    case "omelettes":
      return "Omelettes préparées à la commande avec des œufs de plein air.";
    case "formules":
      return "Réservation conseillée pour le brunch du dimanche.";
    case "boissons":
      return "Cidres servis en bolée traditionnelle ou en bouteille à partager.";
    case "vins":
      return "L'abus d'alcool est dangereux pour la santé. À consommer avec modération.";
  }
}

// ---------- Generic blocks ----------

function GroupedItems({ groups }: { groups: MenuGroup[] }) {
  return (
    <div className="space-y-12">
      {groups.map((g, gi) => (
        <div key={gi}>
          {g.title && (
            <div className="flex items-center gap-4 mb-7">
              <span className="font-hand text-rustic text-2xl">{g.title}</span>
              <span className="flex-1 h-px bg-gradient-to-r from-rustic/30 via-rustic/10 to-transparent" />
            </div>
          )}
          <div className="grid md:grid-cols-2 gap-x-14 gap-y-7">
            {g.items.map((item, i) => (
              <MenuRow key={item.name} item={item} index={i} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ItemsGrid({
  items,
  columns = 2,
}: {
  items: MenuItem[];
  columns?: 1 | 2;
}) {
  return (
    <div
      className={`grid gap-x-14 gap-y-7 ${
        columns === 2 ? "md:grid-cols-2" : "grid-cols-1"
      }`}
    >
      {items.map((item, i) => (
        <MenuRow key={item.name} item={item} index={i} />
      ))}
    </div>
  );
}

function MenuRow({ item, index }: { item: MenuItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.03 * index }}
      className="group"
    >
      <div className="flex items-baseline">
        <h4 className="font-display text-lg md:text-[22px] text-navy tracking-tightest leading-tight">
          {item.name}
          {item.signature && (
            <span className="ml-2 inline-flex items-center align-middle">
              <span className="text-[10px] font-sans tracking-[0.2em] uppercase px-1.5 py-0.5 rounded-sm bg-rustic/10 text-rustic">
                Signature
              </span>
            </span>
          )}
        </h4>
        <span className="menu-dot-leader" aria-hidden="true" />
        <span className="font-display text-lg md:text-[22px] text-rustic whitespace-nowrap">
          {item.price} €
        </span>
      </div>
      <p className="mt-1.5 text-[14.5px] text-chocolate/75 leading-relaxed font-serif">
        {item.description}
      </p>
    </motion.div>
  );
}

// ---------- Supplements ----------

function Supplements() {
  return (
    <div className="mt-14 pt-8 border-t border-chocolate/10">
      <p className="font-hand text-rustic text-xl mb-4">Suppléments</p>
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <div className="flex-1 flex items-baseline gap-3 p-4 rounded-sm bg-beige/40 border border-chocolate/5">
          <span className="font-display text-rustic text-lg whitespace-nowrap">
            {galettesSupplements.premium.price} €
          </span>
          <span className="text-sm text-chocolate/80 font-serif">
            {galettesSupplements.premium.label}
          </span>
        </div>
        <div className="sm:w-72 flex items-baseline gap-3 p-4 rounded-sm bg-beige/40 border border-chocolate/5">
          <span className="font-display text-rustic text-lg whitespace-nowrap">
            {galettesSupplements.standard.price} €
          </span>
          <span className="text-sm text-chocolate/80 font-serif">
            {galettesSupplements.standard.label}
          </span>
        </div>
      </div>
    </div>
  );
}

// ---------- Glaces ----------

function GlacesBlock() {
  return (
    <div className="space-y-12">
      <GroupedItems groups={glacesGroups} />

      <div>
        <div className="flex items-center gap-4 mb-6">
          <span className="font-hand text-rustic text-2xl">Nos parfums</span>
          <span className="flex-1 h-px bg-gradient-to-r from-rustic/30 via-rustic/10 to-transparent" />
        </div>
        <div className="flex flex-wrap gap-2.5">
          {glacesParfums.map((p) => (
            <span
              key={p}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy/5 border border-navy/10 text-navy text-sm"
            >
              <Check className="w-3.5 h-3.5 text-rustic" strokeWidth={2.4} />
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------- Omelettes ----------

function OmelettesBlock() {
  return (
    <div className="space-y-12">
      <div className="grid sm:grid-cols-3 gap-4">
        {omelettesTiers.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="text-center p-7 rounded-sm bg-beige/40 border border-chocolate/10"
          >
            <p className="font-display text-2xl text-navy">{t.name}</p>
            <p className="font-serif italic text-chocolate/65 text-sm mt-1">
              {t.description}
            </p>
            <p className="font-display text-3xl text-rustic mt-5">
              {t.price} €
            </p>
          </motion.div>
        ))}
      </div>

      <div>
        <div className="flex items-center gap-4 mb-6">
          <span className="font-hand text-rustic text-2xl">
            Ingrédients au choix
          </span>
          <span className="flex-1 h-px bg-gradient-to-r from-rustic/30 via-rustic/10 to-transparent" />
        </div>
        <div className="flex flex-wrap gap-2.5">
          {omelettesIngredients.map((ing) => (
            <span
              key={ing}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy/5 border border-navy/10 text-navy text-sm"
            >
              <Check className="w-3.5 h-3.5 text-rustic" strokeWidth={2.4} />
              {ing}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------- Formules ----------

function FormulesBlock() {
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {formules.map((f, i) => (
        <motion.article
          key={f.title}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: i * 0.1 }}
          className={`relative rounded-sm p-7 md:p-9 border ${
            f.highlight
              ? "bg-navy text-cream border-navy shadow-warm"
              : "bg-beige/40 text-charcoal border-chocolate/10"
          }`}
        >
          {f.highlight && (
            <span className="absolute -top-3 left-7 inline-flex items-center gap-1 px-3 py-1 text-[10px] tracking-[0.25em] uppercase bg-butter text-navy rounded-sm font-medium">
              <Sparkles className="w-3 h-3" />
              Incontournable
            </span>
          )}

          <div className="flex items-start justify-between gap-4 mb-1">
            <h4
              className={`font-display text-2xl md:text-3xl tracking-tightest leading-tight ${
                f.highlight ? "text-cream" : "text-navy"
              }`}
            >
              {f.title}
            </h4>
            <p
              className={`font-display text-3xl md:text-4xl whitespace-nowrap ${
                f.highlight ? "text-butter" : "text-rustic"
              }`}
            >
              {f.price} €
            </p>
          </div>
          <p
            className={`font-serif italic text-sm ${
              f.highlight ? "text-cream/70" : "text-chocolate/65"
            }`}
          >
            {f.when}
          </p>

          <ul
            className={`mt-6 space-y-4 pt-6 border-t ${
              f.highlight ? "border-cream/15" : "border-chocolate/10"
            }`}
          >
            {f.steps.map((s, si) => (
              <li key={si}>
                <p
                  className={`text-[13px] tracking-[0.18em] uppercase font-medium ${
                    f.highlight ? "text-butter" : "text-rustic"
                  }`}
                >
                  {s.label}
                </p>
                <p
                  className={`mt-1 font-serif text-[15px] leading-relaxed ${
                    f.highlight ? "text-cream/85" : "text-chocolate/85"
                  }`}
                >
                  {s.options.join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        </motion.article>
      ))}
    </div>
  );
}

// ---------- Vins & Cocktails ----------

function VinsBlock() {
  return (
    <div className="space-y-12">
      {/* Wines */}
      <div>
        <div className="flex items-center gap-4 mb-7">
          <span className="font-hand text-rustic text-2xl">Vins</span>
          <span className="flex-1 h-px bg-gradient-to-r from-rustic/30 via-rustic/10 to-transparent" />
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {wines.map((w, i) => (
            <WineCard key={w.name} wine={w} index={i} />
          ))}
        </div>
      </div>

      <GroupedItems groups={barGroups} />
    </div>
  );
}

function WineCard({ wine, index }: { wine: WineType; index: number }) {
  const colorClass =
    wine.color === "Rouge"
      ? "text-rustic"
      : wine.color === "Rosé"
        ? "text-rustic/70"
        : "text-butter";

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="rounded-sm bg-beige/40 border border-chocolate/10 p-5 md:p-6"
    >
      <div className="flex items-baseline justify-between gap-2">
        <h4 className="font-display text-xl text-navy tracking-tightest leading-tight">
          {wine.name}
        </h4>
        <span
          className={`text-[10px] font-sans tracking-[0.2em] uppercase px-1.5 py-0.5 rounded-sm bg-cream ${colorClass}`}
        >
          {wine.color}
        </span>
      </div>
      <p className="text-xs text-chocolate/60 mt-0.5 font-serif italic">
        {wine.region}
      </p>

      <ul className="mt-5 divide-y divide-chocolate/10 border-t border-chocolate/10">
        {wine.sizes.map((s) => (
          <li
            key={s.size}
            className="flex items-baseline justify-between py-2"
          >
            <span className="text-sm text-chocolate/75 font-serif tracking-wide">
              {s.size}
            </span>
            <span className="font-display text-rustic text-base tabular-nums">
              {s.price} €
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
