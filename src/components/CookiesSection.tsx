import Image from "next/image";
import Link from "next/link";
import CenteredSwipeRow from "@/components/CenteredSwipeRow";
import SmartVideo from "@/components/SmartVideo";

const DRIZZLES = [
  "Nutella",
  "Chocolate Fudge",
  "Biscoff Cookie Butter",
  "Caramel",
  "White Chocolate",
  "Dulce de Leche",
];
const TOPPINGS = ["Marshmallows", "Fresh Strawberries", "Flaky Salt", "Sprinkles"];
const VIDEOS = ["cookies-toppings", "cookies-scoop", "cookies-caramel"];

function ChoiceList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="text-gold-dark tracking-[0.25em] uppercase text-xs mb-3">{title}</p>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li
            key={item}
            className="border border-gold/40 bg-white/60 px-3 py-1.5 text-sm text-charcoal/80"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Home page: the scoopable cookies & ice cream dessert cart. */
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

            <div className="mt-10 space-y-6">
              <ChoiceList title="Drizzles" items={DRIZZLES} />
              <ChoiceList title="Toppings" items={TOPPINGS} />
            </div>

            <p className="mt-10 border-l-2 border-gold pl-4 text-sm text-charcoal/60 leading-relaxed">
              <span className="block text-charcoal/80 tracking-[0.2em] uppercase text-xs mb-1">
                Please Note
              </span>
              A dedicated electrical circuit is required exclusively for our oven. No other
              high powered appliances may share this circuit during service.
            </p>

            <Link
              href="/contact?menu=scoopable-cookies-ice-cream"
              className="inline-block mt-10 w-full sm:w-auto text-center bg-charcoal text-gold px-10 py-4 tracking-[0.2em] uppercase text-sm hover:bg-gold hover:text-charcoal transition-all duration-500 border border-charcoal hover:border-gold"
            >
              Book the Dessert Cart
            </Link>
          </div>
        </div>

        {/* Phones: swipe row that opens on the middle video. Larger screens: three across. */}
        <CenteredSwipeRow className="mt-20 -mx-6 px-6 md:mx-auto md:px-0 md:max-w-4xl flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {VIDEOS.map((name) => (
            <div
              key={name}
              className="snap-center shrink-0 w-[62%] sm:w-[42%] md:w-auto aspect-[9/16] overflow-hidden bg-charcoal"
            >
              <SmartVideo name={name} className="w-full h-full object-cover" />
            </div>
          ))}
        </CenteredSwipeRow>
      </div>
    </section>
  );
}
