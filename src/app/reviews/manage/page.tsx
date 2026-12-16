import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Stars from "@/components/Stars";
import { displayName, getReviewForOwner } from "@/lib/reviews";
import { updateReviewStatus } from "./actions";

export const metadata: Metadata = {
  title: "Manage Review",
  robots: { index: false, follow: false },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const buttonBase =
  "w-full sm:w-auto px-6 sm:px-10 py-4 tracking-[0.2em] uppercase text-sm transition-all duration-500 border";

export default async function ManageReviewPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const id = typeof params.id === "string" ? params.id : "";
  const token = typeof params.token === "string" ? params.token : "";
  const done = params.done;
  const review = await getReviewForOwner(id, token);

  return (
    <>
      <PageHeader subtitle="Owner Only" title="Manage" titleAccent="Review" />

      <section className="py-16 md:py-24 marble-bg">
        <div className="max-w-2xl mx-auto px-6">
          {!review ? (
            <div className="bg-white/80 shadow-xl p-10 text-center">
              <p className="font-serif text-2xl text-charcoal mb-3">Link not found</p>
              <p className="text-charcoal/60">
                This review link is incomplete or no longer works. Open the button in the
                review email again.
              </p>
            </div>
          ) : (
            <div className="bg-white/80 shadow-xl p-8 md:p-12">
              {done === "published" && (
                <p className="mb-8 border border-gold/40 bg-gold/10 px-4 py-3 text-center text-charcoal text-sm">
                  Published. It&apos;s on the website now.
                </p>
              )}
              {done === "hidden" && (
                <p className="mb-8 border border-charcoal/15 bg-charcoal/5 px-4 py-3 text-center text-charcoal text-sm">
                  Removed. It no longer shows on the website.
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <span className="bg-charcoal px-3 py-1.5 rounded-sm">
                  <Stars rating={review.rating} />
                </span>
                <StatusBadge status={review.status} />
              </div>

              <blockquote className="font-serif text-xl md:text-2xl text-charcoal leading-relaxed whitespace-pre-line break-words">
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <p className="mt-4 text-charcoal/60 text-sm tracking-wider uppercase">
                {displayName(review.name)}
                <span className="normal-case tracking-normal">
                  {" "}
                  &middot; shown on the site like this
                </span>
              </p>

              <form action={updateReviewStatus} className="mt-10 flex flex-col sm:flex-row gap-3 sm:justify-center">
                <input type="hidden" name="id" value={review.id} />
                <input type="hidden" name="token" value={token} />
                {review.status !== "published" ? (
                  <button
                    name="status"
                    value="published"
                    className={`${buttonBase} bg-charcoal text-gold border-charcoal hover:bg-gold hover:text-charcoal hover:border-gold`}
                  >
                    {review.status === "hidden" ? "Publish Again" : "Publish to Website"}
                  </button>
                ) : (
                  <button
                    name="status"
                    value="hidden"
                    className={`${buttonBase} bg-transparent text-charcoal border-charcoal/30 hover:border-charcoal`}
                  >
                    Remove from Site
                  </button>
                )}
              </form>

              {review.status === "published" && (
                <p className="mt-6 text-center">
                  <Link href="/reviews#guest-reviews" className="text-gold-dark underline underline-offset-4 text-sm">
                    See it on the website
                  </Link>
                </p>
              )}
              <p className="mt-8 text-center text-charcoal/40 text-xs leading-relaxed">
                Keep this link to yourself: anyone who has it can publish or remove this review.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function StatusBadge({ status }: { status: "pending" | "published" | "hidden" }) {
  const styles = {
    pending: "bg-amber-50 text-amber-800 border-amber-200",
    published: "bg-emerald-50 text-emerald-800 border-emerald-200",
    hidden: "bg-charcoal/5 text-charcoal/60 border-charcoal/15",
  };
  const labels = { pending: "Not on the website yet", published: "Live on the website", hidden: "Removed" };
  return (
    <span className={`border px-3 py-1 text-xs tracking-wider uppercase ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}
