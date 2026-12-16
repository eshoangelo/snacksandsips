/** Read-only gold stars, e.g. for a published review. */
export default function Stars({
  rating,
  className = "w-4 h-4",
  emptyClassName = "text-cream/20",
}: {
  rating: number;
  className?: string;
  emptyClassName?: string;
}) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="currentColor"
          className={`${className} ${star <= rating ? "text-gold" : emptyClassName}`}
        >
          <path d="M12 2.5l2.94 5.96 6.58.96-4.76 4.64 1.12 6.55L12 17.52l-5.88 3.09 1.12-6.55L2.48 9.42l6.58-.96L12 2.5z" />
        </svg>
      ))}
    </span>
  );
}
