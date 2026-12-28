import Link from "next/link";
import ReviewCard, { RatingSummary } from "@/components/ReviewCard";
import { getPublishedReviews } from "@/lib/reviews";

/** Home page: the newest published reviews. Renders nothing until one is published. */
export default async function ReviewsSection() {
  const reviews = await getPublishedReviews();
  if (reviews.length === 0) return null;
  const shown = reviews.slice(0, 3);

  return (
    <section className="pt-12 pb-24 md:pt-16 md:pb-32 bg-charcoal border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-gold tracking-[0.3em] uppercase text-sm mb-4">Kind Words</p>
        <h2 className="font-serif text-4xl md:text-6xl text-white mb-6">What Our Guests Say</h2>
        <div className="gold-separator mx-auto mb-6" />
        <RatingSummary reviews={reviews} />

        {/* Phones: swipe sideways through the cards. Larger screens: side by side. */}
        <div className="no-scrollbar -mx-6 px-6 flex gap-4 md:gap-6 md:justify-center overflow-x-auto md:overflow-visible snap-x snap-mandatory">
          {shown.map((review) => (
            <div
              key={review.id}
              className={`snap-center shrink-0 md:w-[calc((100%-3rem)/3)] ${
                shown.length === 1 ? "w-full" : "w-[85%] sm:w-[60%]"
              }`}
            >
              <ReviewCard review={review} clamp />
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/reviews#guest-reviews"
            className="inline-block border border-gold text-gold px-10 py-4 tracking-[0.2em] uppercase text-sm hover:bg-gold hover:text-charcoal transition-all duration-500"
          >
            Read All Reviews
          </Link>
          <Link
            href="/reviews#leave-a-review"
            className="inline-block border border-gold bg-gold text-charcoal px-10 py-4 tracking-[0.2em] uppercase text-sm hover:bg-transparent hover:text-gold transition-all duration-500"
          >
            Leave a Review
          </Link>
        </div>
      </div>
    </section>
  );
}
