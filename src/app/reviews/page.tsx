"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import StarRating from "@/components/StarRating";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_REVIEW = 2000;

const inputClass =
  "w-full border-b border-charcoal/20 bg-transparent py-3 text-charcoal focus:border-gold focus:outline-none transition-colors";
const labelClass = "block text-charcoal/60 text-sm tracking-wider uppercase mb-2";

export default function ReviewsPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    rating: 0,
    review: "",
    canFeature: false,
    website: "", // honeypot, hidden from people
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [attempted, setAttempted] = useState(false);

  const emailInvalid = form.email !== "" && !EMAIL_RE.test(form.email);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value, type } = e.target;
    const next = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setForm((prev) => ({ ...prev, [name]: next }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setAttempted(true);
    if (!form.rating || emailInvalid) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        return;
      }
      const data: unknown = await res.json().catch(() => null);
      const message =
        typeof data === "object" && data !== null && "error" in data && typeof data.error === "string"
          ? data.error
          : "";
      setErrorMessage(message || "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setErrorMessage("Something went wrong. Please try again.");
      setStatus("error");
    }
  }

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
          </p>

          <div className="max-w-2xl mx-auto bg-white/80 backdrop-blur-sm shadow-xl p-10 md:p-14">
            <h2 className="font-serif text-3xl text-charcoal text-center mb-2">
              Leave a Review
            </h2>
            <div className="gold-separator mx-auto mb-10" />

            {status === "success" ? (
              <div className="text-center py-8">
                <p className="font-serif text-2xl text-charcoal mb-3">Thank you!</p>
                <p className="text-charcoal/70 text-lg">
                  We truly appreciate you taking the time to share your experience.
                </p>
              </div>
            ) : (
              <form className="space-y-8" onSubmit={handleSubmit}>
                <fieldset className="text-center">
                  <legend className={`${labelClass} w-full text-center`}>
                    Your Rating <span className="text-red-400">*</span>
                  </legend>
                  <StarRating
                    value={form.rating}
                    onChange={(rating) => setForm((prev) => ({ ...prev, rating }))}
                    invalid={attempted && !form.rating}
                  />
                  {attempted && !form.rating && (
                    <p className="text-red-400 text-xs mt-1">Please choose a star rating.</p>
                  )}
                </fieldset>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="review-name" className={labelClass}>
                      Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="review-name"
                      type="text"
                      name="name"
                      required
                      maxLength={100}
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="review-email" className={labelClass}>
                      Email <span className="normal-case tracking-normal text-charcoal/40">(optional)</span>
                    </label>
                    <input
                      id="review-email"
                      type="email"
                      name="email"
                      maxLength={254}
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      className={`${inputClass} ${emailInvalid ? "border-red-400 focus:border-red-400" : ""}`}
                      placeholder="your@email.com"
                    />
                    {emailInvalid && (
                      <p className="text-red-400 text-xs mt-1">Please enter a valid email address.</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="review-text" className={labelClass}>
                    Your Review <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    id="review-text"
                    name="review"
                    required
                    rows={5}
                    maxLength={MAX_REVIEW}
                    value={form.review}
                    onChange={handleChange}
                    className={`${inputClass} resize-none`}
                    placeholder="Tell us about the boards, the sips, and your event..."
                  />
                  {form.review.length > MAX_REVIEW - 200 && (
                    <p className="text-charcoal/40 text-xs mt-1 text-right">
                      {form.review.length} / {MAX_REVIEW}
                    </p>
                  )}
                </div>

                <label className="flex items-start gap-3 text-charcoal/70 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    name="canFeature"
                    checked={form.canFeature}
                    onChange={handleChange}
                    className="mt-0.5 h-4 w-4 accent-gold"
                  />
                  <span>Snacks &amp; Sips may share my review on its website and social media.</span>
                </label>

                {/* Honeypot: off-screen so people never see or tab to it */}
                <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                  <label htmlFor="review-website">Website</label>
                  <input
                    id="review-website"
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={handleChange}
                  />
                </div>

                {status === "error" && (
                  <p className="text-red-500 text-sm text-center">{errorMessage}</p>
                )}

                <div className="text-center pt-2">
                  <button
                    type="submit"
                    onClick={() => setAttempted(true)}
                    disabled={status === "loading"}
                    className="bg-charcoal text-gold px-12 py-4 tracking-[0.2em] uppercase text-sm hover:bg-gold hover:text-charcoal transition-all duration-500 border border-charcoal hover:border-gold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === "loading" ? "Sending..." : "Submit Review"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
