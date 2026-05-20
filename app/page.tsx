import HomeClient from "@/components/HomeClient";
import { getGoogleRating } from "@/lib/google-places";

export default async function HomePage() {
  const { rating, reviewCount } = await getGoogleRating();

  return (
    <main className="relative">
      <HomeClient googleRating={rating} googleReviewCount={reviewCount} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Restaurant",
            name: "Le Petit Breton",
            servesCuisine: "Bretonne",
            priceRange: "€€",
            address: {
              "@type": "PostalAddress",
              streetAddress: "5 Boulevard Victor",
              addressLocality: "Paris",
              postalCode: "75015",
              addressCountry: "FR",
            },
            telephone: "+33984691621",
            url: "https://lepetitbreton.fr",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: String(rating),
              reviewCount: String(reviewCount),
            },
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "10:00",
                closes: "23:00",
              },
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: "Saturday",
                opens: "10:30",
                closes: "23:00",
              },
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: "Sunday",
                opens: "10:30",
                closes: "22:30",
              },
            ],
          }),
        }}
      />
    </main>
  );
}
