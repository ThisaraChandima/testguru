export function Stars({ rating }: { rating: number }) {
  const rounded = Math.round(rating);
  return (
    <span className="inline-flex items-center gap-0.5 text-gold" aria-label={`${rating} stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < rounded ? "opacity-100" : "opacity-25"}>
          {"\u2605"}
        </span>
      ))}
    </span>
  );
}
