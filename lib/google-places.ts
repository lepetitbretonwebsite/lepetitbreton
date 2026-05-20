export type GoogleRating = {
  rating: number;
  reviewCount: number;
};

export async function getGoogleRating(): Promise<GoogleRating> {
  try {
    const res = await fetch(
      `https://maps.googleapis.com/maps/api/place/details/json?place_id=${process.env.GOOGLE_PLACE_ID}&fields=rating,user_ratings_total&key=${process.env.GOOGLE_PLACES_API_KEY}`,
      { next: { revalidate: 86400 } } // rafraîchit toutes les 24h automatiquement
    );
    const data = await res.json();
    if (data.status !== "OK") throw new Error(data.status);
    return {
      rating: data.result.rating,
      reviewCount: data.result.user_ratings_total,
    };
  } catch {
    // Valeurs de secours si l'API est indisponible
    return { rating: 4.9, reviewCount: 105 };
  }
}
