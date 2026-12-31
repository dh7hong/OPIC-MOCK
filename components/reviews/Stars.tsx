/** A row of five stars, filled up to the rating. */
export function Stars({ rating, size = 18 }: { rating: number; size?: number }) {
  const full = Math.round(rating);
  return (
    <span role="img" aria-label={`${rating} out of 5 stars`} className="review-stars" style={{ fontSize: size }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} aria-hidden className={n <= full ? "review-star-on" : undefined}>★</span>
      ))}
    </span>
  );
}
