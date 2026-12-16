import { NextResponse } from "next/server";
import { renderBrandedEmail, sendAdminEmail, type EmailAction } from "@/lib/email";
import { readJsonObject, readText } from "@/lib/form";
import { createReview, displayName } from "@/lib/reviews";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME = 100;
const MAX_EMAIL = 254;
const MAX_REVIEW = 2000;

function badRequest(error: string) {
  return NextResponse.json({ error }, { status: 400 });
}

export async function POST(req: Request) {
  const body = await readJsonObject(req);
  if (!body) return badRequest("Invalid request.");

  // Honeypot: the "website" field is hidden from people, so only bots fill it.
  // Report success so they don't retry, but send nothing.
  if (readText(body.website)) {
    return NextResponse.json({ success: true });
  }

  const name = readText(body.name);
  const email = readText(body.email);
  const review = readText(body.review);
  const rating = body.rating;
  const canFeature = body.canFeature === true;

  if (!name || name.length > MAX_NAME) return badRequest("Please enter your name.");
  if (email && (email.length > MAX_EMAIL || !EMAIL_RE.test(email))) {
    return badRequest("Please enter a valid email address.");
  }
  if (typeof rating !== "number" || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return badRequest("Please choose a rating from 1 to 5 stars.");
  }
  if (!review) return badRequest("Please write a few words about your experience.");
  if (review.length > MAX_REVIEW) {
    return badRequest(`Please keep your review under ${MAX_REVIEW} characters.`);
  }

  const stars = "★".repeat(rating) + "☆".repeat(5 - rating);

  // Reviews the guest agreed to share are saved so the owner can publish them
  // from the email. If saving fails, the email still goes out.
  let action: EmailAction | undefined;
  if (canFeature) {
    try {
      const saved = await createReview({ name, email, rating, text: review });
      if (saved) {
        const link = new URL("/reviews/manage", req.url);
        link.searchParams.set("id", saved.id);
        link.searchParams.set("token", saved.token);
        action = {
          label: "Review & publish",
          href: link.toString(),
          note: `Opens a private page where you can put this review on the website (shown as "${displayName(name)}"). Nothing goes live until you tap Publish.`,
        };
      }
    } catch (err) {
      console.error("Could not save review:", err);
    }
  }

  const { error } = await sendAdminEmail({
    subject: `New ${rating}-star review from ${name}`,
    replyTo: email || undefined,
    html: renderBrandedEmail(
      "New Review Received",
      [
        { label: "Rating", value: `${stars}  (${rating} of 5)` },
        { label: "Name", value: name },
        { label: "Email", value: email || "Not provided" },
        { label: "OK to feature on website", value: canFeature ? "Yes" : "No, keep private" },
        { label: "Review", value: review },
      ],
      action
    ),
  });

  if (error) {
    console.error("Review email failed:", error);
    return NextResponse.json(
      { error: "We couldn't send your review. Please try again." },
      { status: 500 }
    );
  }

  // pending: saved for the owner to publish, so the guest can be told it may appear on the site.
  return NextResponse.json({ success: true, pending: Boolean(action) });
}
