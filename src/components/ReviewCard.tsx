import Stars from "@/components/Stars";
import type { PublicReview } from "@/lib/reviews";

function reviewMonth(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "America/Detroit",
  });
}

/** One published guest review. `clamp` shortens long reviews (home page). */
export default function ReviewCard({ review, clamp = false }: { review: PublicReview; clamp?: boolean }) {
  return (
    <figure className="h-full flex flex-col text-left bg-charcoal-light/70 border border-gold/15 p-7 md:p-8">
      <Stars rating={review.rating} />
      <blockquote
        className={`mt-5 flex-1 font-serif text-lg text-cream/90 leading-relaxed whitespace-pre-line break-words ${
          clamp ? "line-clamp-6" : ""
        }`}
      >
        &ldquo;{review.text}&rdquo;
      </blockquote>
      <figcaption className="mt-6 flex items-baseline justify-between gap-4">
        <span className="text-gold text-sm tracking-[0.2em] uppercase">{review.name}</span>
        <span className="text-cream/40 text-xs">{reviewMonth(review.createdAt)}</span>
      </figcaption>
    </figure>
  );
}

/** "★★★★★ 4.9 · Based on 12 reviews" */
export function RatingSummary({ reviews }: { reviews: PublicReview[] }) {
  const average = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 mb-12">
      <Stars rating={Math.round(average)} className="w-5 h-5" />
      <span className="font-serif text-2xl text-white">{average.toFixed(1)}</span>
      <span className="text-cream/50 text-sm tracking-wider uppercase">
        Based on {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
      </span>
    </div>
  );
}
