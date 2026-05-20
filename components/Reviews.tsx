"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Quote, Star, MapPin } from "lucide-react";
import { reviews } from "@/lib/data";

const fiveStarReviews = reviews.filter((r) => r.rating === 5);

interface ReviewsProps {
  rating?: number;
  reviewCount?: number;
}

export default function Reviews({ rating = 4.9, reviewCount = 105 }: ReviewsProps) {
  const dailyReviews = useMemo(() => {
    const d = new Date();
    const seed = d.getFullYear() * 500 + d.getMonth() * 31 + d.getDate();
    const offset = seed % fiveStarReviews.length;
    return [...fiveStarReviews.slice(offset), ...fiveStarReviews.slice(0, offset)];
  }, []);

  return (
    <section
      id="reviews"
      className="relative py-24 md:py-36 bg-chocolate text-cream overflow-hidden"
    >
      {/* Warm spotlights */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-butter/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-rustic/15 blur-[120px] pointer-events-none" />
      <div className="noise-overlay" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="divider-ornament mb-6 text-butter">Ils en parlent</span>
          <h2 className="font-display text-cream text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tightest font-medium">
            Ce que disent
            <span className="italic font-light text-butter"> nos voisins.</span>
          </h2>

          {/* Aggregate rating */}
          <div className="mt-8 inline-flex items-center gap-5 px-6 py-4 rounded-full bg-cream/5 border border-cream/15 backdrop-blur-sm">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 text-butter fill-butter"
                  strokeWidth={1}
                />
              ))}
            </div>
            <span className="text-2xl font-display text-cream">{rating.toFixed(1).replace(".", ",")}</span>
            <span className="text-cream/60 text-sm tracking-wide">
              sur {reviewCount} avis Google
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {dailyReviews.map((r, i) => (
            <motion.article
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.8,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative bg-cream/5 backdrop-blur-sm border border-cream/10 p-7 rounded-sm hover:bg-cream/[0.08] hover:border-butter/30 transition-all duration-500"
            >
              <Quote
                className="absolute top-5 right-5 w-7 h-7 text-butter/30"
                strokeWidth={1.2}
              />

              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    className={`w-4 h-4 ${
                      j < Math.floor(r.rating)
                        ? "text-butter fill-butter"
                        : "text-cream/15"
                    }`}
                    strokeWidth={1}
                  />
                ))}
              </div>

              <p className="font-serif italic text-cream/90 text-[15.5px] leading-relaxed mb-6">
                « {r.text} »
              </p>

              <footer className="flex items-center gap-3 pt-5 border-t border-cream/10">
                <div className="w-10 h-10 rounded-full bg-butter/15 text-butter flex items-center justify-center font-display text-lg shrink-0">
                  {r.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-display text-cream text-base leading-tight">
                    {r.name}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1">
                    {r.localGuide && (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-sm bg-[#1a73e8]/20 border border-[#1a73e8]/30 text-[10px] font-medium tracking-wide text-[#7ab4f5]">
                        <MapPin className="w-2.5 h-2.5" strokeWidth={2.5} />
                        Local Guide
                      </span>
                    )}
                    <p className="text-xs text-cream/50">
                      {r.reviewCount && `${r.reviewCount} avis · `}{r.source} · {r.date}
                    </p>
                  </div>
                </div>
              </footer>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
