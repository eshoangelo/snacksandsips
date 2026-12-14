import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leave a Review",
  description:
    "Enjoyed Snacks & Sips at your event? Share your experience with our luxury charcuterie boards and handcrafted drinks.",
  openGraph: {
    title: "Leave a Review | Snacks & Sips",
    description: "Share your Snacks & Sips experience with us.",
    url: "https://snacksnsips.com/reviews",
  },
};

export default function ReviewsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
