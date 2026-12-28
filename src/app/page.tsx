import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SmartVideo from "@/components/SmartVideo";
import SipsCarousel from "@/components/SipsCarousel";
import ReviewsSection from "@/components/ReviewsSection";
import CookiesSection from "@/components/CookiesSection";

// Publishing or removing a review refreshes this page right away; this is a fallback.
export const revalidate = 3600;

// Canonical lives on the page, not the root layout, so other routes don't inherit "/".
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      {/* ───── Hero ───── */}
      <section className="relative h-screen w-full overflow-hidden">
        <SmartVideo name="drinks-hero" className="absolute inset-0 w-full h-full object-cover" />

        <div className="hero-overlay absolute inset-0" />

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <div className="animate-fade-in-up">
            <h1
              className="font-serif text-6xl md:text-8xl lg:text-9xl tracking-[0.15em] text-white font-semibold"
              style={{
                color: "#ffffff",
                filter:
                  "drop-shadow(0 1px 2px rgba(0,0,0,0.55)) drop-shadow(0 3px 14px rgba(0,0,0,0.45))",
              }}
            >
              SNACKS
            </h1>
            <div className="flex items-center justify-center gap-4 my-2">
              <div className="w-16 md:w-24 h-[1px] bg-gold" />
              <span className="text-gold text-2xl md:text-3xl font-serif">
                &amp;
              </span>
              <div className="w-16 md:w-24 h-[1px] bg-gold" />
            </div>
            <h1
              className="font-serif text-6xl md:text-8xl lg:text-9xl tracking-[0.15em] text-white font-semibold"
              style={{
                color: "#ffffff",
                filter:
                  "drop-shadow(0 1px 2px rgba(0,0,0,0.55)) drop-shadow(0 3px 14px rgba(0,0,0,0.45))",
              }}
            >
              SIPS
            </h1>
          </div>

          {/* Black shadow hugs the letters so the slogan reads over any frame of the video */}
          <p
            className="animate-fade-in-up-delay-1 mt-8 text-lg md:text-2xl tracking-[0.15em] uppercase font-semibold max-w-[19rem] md:max-w-none md:whitespace-nowrap"
            style={{
              filter:
                "drop-shadow(0 0 1px rgba(0,0,0,0.9)) drop-shadow(0 1px 2px rgba(0,0,0,0.8)) drop-shadow(0 0 8px rgba(0,0,0,0.7))",
            }}
          >
            <span
              className="gold-shimmer"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #e0c063, #f5e2a0, #e8cb74, #f5e2a0, #e0c063)",
              }}
            >
              Elevated Indulgences for Every Occasion
            </span>
          </p>

          <Link
            href="/about"
            className="animate-fade-in-up-delay-2 mt-12 border border-gold bg-gold text-charcoal px-10 py-4 tracking-[0.2em] uppercase text-sm shadow-lg hover:bg-transparent hover:text-gold transition-all duration-500"
          >
            Discover More
          </Link>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="w-[1px] h-12 bg-gold/50" />
          </div>
        </div>
      </section>

      {/* ───── Teaser Sections ───── */}
      <section className="py-24 md:py-32 bg-charcoal">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="overflow-hidden">
              <SmartVideo name="videodrink" className="w-full h-[400px] md:h-[500px] object-cover" />
            </div>
            <div>
              <p className="text-gold tracking-[0.3em] uppercase text-sm mb-4">
                Our Story
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-white mb-6 leading-tight">
                Where Nostalgia
                <br />
                <span className="text-gold italic">Meets Luxury</span>
              </h2>
              <div className="gold-separator mb-6" />
              <p className="text-cream/70 leading-relaxed text-lg mb-8">
                Born from a love of gathering and the rich flavors of Middle
                Eastern heritage, we bring a fresh take on the charcuterie
                experience.
              </p>
              <Link
                href="/about"
                className="inline-block border border-gold text-gold px-8 py-3 tracking-[0.2em] uppercase text-sm hover:bg-gold hover:text-charcoal transition-all duration-500"
              >
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───── Scoopable Cookies & Ice Cream ───── */}
      <CookiesSection />

      {/* ───── Boards Teaser ───── */}
      <section className="py-24 md:py-32 marble-bg">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gold-dark tracking-[0.3em] uppercase text-sm mb-4">
            Curated With Care
          </p>
          <h2 className="font-serif text-4xl md:text-6xl text-charcoal mb-6">
            The Boards
          </h2>
          <div className="gold-separator mx-auto mb-12" />

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                src: "/images/charcuterie-board-closeup.jpg",
                title: "The Classic",
                objectPos: "object-center",
              },
              {
                src: "/images/JC6A0489.JPEG",
                title: "A Taste Of Back Home",
                objectPos: "object-[center_70%]",
              },
              {
                src: "/images/valentineboard.png",
                title: "The Seasonal",
                objectPos: "object-center",
              },
            ].map((b, i) => (
              <div key={i} className="group overflow-hidden">
                <div className="overflow-hidden h-56 md:h-72">
                  <Image
                    src={b.src}
                    alt={b.title}
                    width={400}
                    height={288}
                    className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ${b.objectPos}`}
                  />
                </div>
                <h3 className="font-serif text-xl text-charcoal mt-4">
                  {b.title}
                </h3>
              </div>
            ))}
          </div>

          <Link
            href="/boards"
            className="inline-block mt-12 bg-charcoal text-gold px-10 py-4 tracking-[0.2em] uppercase text-sm hover:bg-gold hover:text-charcoal transition-all duration-500 border border-charcoal hover:border-gold"
          >
            View All Boards
          </Link>
        </div>
      </section>

      {/* ───── Sips Teaser ───── */}
      <section className="pt-24 pb-12 md:pt-32 md:pb-16 bg-charcoal">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gold tracking-[0.3em] uppercase text-sm mb-4">
            Handcrafted Refreshments
          </p>
          <h2 className="font-serif text-4xl md:text-6xl text-white mb-6">
            The Sips
          </h2>
          <div className="gold-separator mx-auto mb-12" />

          <div className="overflow-hidden rounded-sm mb-12 max-w-4xl mx-auto">
            <Image
              src="/images/slushie-lineup.jpg"
              alt="Four Snacks & Sips frozen drinks in orange and blue, topped with citrus slices and flowers"
              width={1290}
              height={1707}
              sizes="(min-width: 896px) 56rem, 100vw"
              className="w-full aspect-[5/3] object-cover object-[50%_66%]"
            />
          </div>

          <SipsCarousel />

          <Link
            href="/sips"
            className="inline-block mt-12 border border-gold text-gold px-10 py-4 tracking-[0.2em] uppercase text-sm hover:bg-gold hover:text-charcoal transition-all duration-500"
          >
            View All Sips
          </Link>
        </div>
      </section>

      {/* ───── Reviews ───── */}
      <ReviewsSection />

      {/* ───── CTA ───── */}
      <section className="py-24 md:py-32 marble-bg text-center">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-gold-dark tracking-[0.3em] uppercase text-sm mb-4">
            Let&apos;s Create Something Special
          </p>
          <h2 className="font-serif text-4xl md:text-6xl text-charcoal mb-6">
            Transform Your Event
          </h2>
          <div className="gold-separator mx-auto mb-8" />
          <p className="text-charcoal/60 text-lg leading-relaxed mb-10">
            From intimate gatherings to grand celebrations, we tailor every
            board and every sip to your occasion.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-charcoal text-gold px-12 py-4 tracking-[0.2em] uppercase text-sm hover:bg-gold hover:text-charcoal transition-all duration-500 border border-charcoal hover:border-gold"
          >
            Book Us
          </Link>
        </div>
      </section>
    </>
  );
}
