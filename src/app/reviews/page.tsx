import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ReviewCard, { RatingSummary } from "@/components/ReviewCard";
import ReviewForm from "@/components/ReviewForm";
import { getPublishedReviews } from "@/lib/reviews";

// Publishing or removing a review refreshes this page right away; this is a fallback.
export const revalidate = 3600;

// On the page, not the layout, so the private /reviews/manage page doesn't inherit it.
export const metadata: Metadata = {
  alternates: { canonical: "/reviews" },
};

export default async function ReviewsPage() {
  const reviews = await getPublishedReviews();

  return (
    <>
      <PageHeader
        subtitle="We'd Love to Hear From You"
        title="Share"
        titleAccent="Your Experience"
      />

      <section className="py-20 md:py-28 marble-bg">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-center text-charcoal/60 text-lg leading-relaxed max-w-2xl mx-auto mb-16">
            Thank you for letting Snacks &amp; Sips be part of your gathering. Your
            feedback helps us make every board and every sip even better.
            {reviews.length > 0 && (
              <>
                {" "}
                <a href="#guest-reviews" className="text-gold-dark underline underline-offset-4 whitespace-nowrap">
                  Read what guests are saying
                </a>
              </>
            )}
          </p>

          <ReviewForm />
        </div>
      </section>

      {reviews.length > 0 && (
        <section id="guest-reviews" className="scroll-mt-20 py-20 md:py-28 bg-charcoal">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-gold tracking-[0.3em] uppercase text-sm mb-4">Kind Words</p>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">What Our Guests Say</h2>
            <div className="gold-separator mx-auto mb-6" />
            <RatingSummary reviews={reviews} />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
              {reviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
