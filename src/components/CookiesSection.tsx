import Image from "next/image";
import Link from "next/link";
import CookieVideos from "@/components/CookieVideos";

/** Home page teaser for the dessert cart. Drizzles, toppings and booking live on /sweets. */
export default function CookiesSection() {
  return (
    <section id="cookies" className="scroll-mt-20 py-24 md:py-32 marble-bg border-b border-gold/25">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14 md:mb-20">
          <p className="flex items-center justify-center gap-3 text-gold-dark tracking-[0.3em] uppercase text-sm mb-4">
            <span className="bg-charcoal text-gold px-2.5 py-1 text-[11px] tracking-[0.25em]">New</span>
            Fresh From the Oven
          </p>
          <h2 className="font-serif text-4xl md:text-6xl text-charcoal mb-4 leading-tight">
            Scoopable Cookies
            <br />
            <span className="text-gold-dark italic">&amp; Ice Cream</span>
          </h2>
          <p className="font-serif italic text-xl md:text-2xl text-charcoal/70">
            Warm. Gooey. Indulgent. Unforgettable.
          </p>
          <div className="gold-separator mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-2 gap-14 md:gap-16 items-center">
          <div className="relative w-full max-w-md mx-auto">
            <div className="absolute -inset-3 border border-gold/30" />
            <Image
              src="/images/scoopable-cookies.jpg"
              alt="Warm scoopable chocolate chip cookie with vanilla ice cream, Nutella drizzle and fresh strawberries in a Snacks & Sips tray"
              width={1086}
              height={1448}
              sizes="(min-width: 768px) 28rem, 100vw"
              className="relative w-full h-auto shadow-xl"
            />
          </div>

          <div>
            <p className="text-charcoal/80 text-lg leading-relaxed mb-5">
              Meet your new favorite dessert experience. Our signature warm, scoopable
              chocolate chip cookies are served alongside creamy vanilla ice cream and
              finished with your choice of decadent drizzles and delicious toppings.
            </p>
            <p className="text-charcoal/80 text-lg leading-relaxed mb-5">
              Served fresh out the oven from our beautifully styled dessert cart, each
              creation is customized right in front of your guests, making every bite a
              little more memorable.
            </p>
            <p className="text-charcoal/80 text-lg leading-relaxed">
              From weddings and birthdays to corporate celebrations and private
              gatherings, Snacks &amp; Sips brings an elevated twist to everyone&apos;s
              favorite comfort dessert.
            </p>

            <Link
              href="/sweets"
              className="inline-block mt-10 w-full sm:w-auto text-center bg-charcoal text-gold px-10 py-4 tracking-[0.2em] uppercase text-sm hover:bg-gold hover:text-charcoal transition-all duration-500 border border-charcoal hover:border-gold"
            >
              View All Sweets
            </Link>
          </div>
        </div>

        <div className="mt-20">
          <CookieVideos />
        </div>
      </div>
    </section>
  );
}
