import CenteredSwipeRow from "@/components/CenteredSwipeRow";
import SmartVideo from "@/components/SmartVideo";

const VIDEOS = ["cookies-toppings", "cookies-scoop", "cookies-caramel"];

/** Phones: swipe row that opens on the middle video. Larger screens: three across. */
export default function CookieVideos() {
  return (
    <CenteredSwipeRow className="-mx-6 px-6 md:mx-auto md:px-0 md:max-w-4xl flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {VIDEOS.map((name) => (
        <div
          key={name}
          className="snap-center shrink-0 w-[62%] sm:w-[42%] md:w-auto aspect-[9/16] overflow-hidden bg-charcoal"
        >
          <SmartVideo name={name} className="w-full h-full object-cover" />
        </div>
      ))}
    </CenteredSwipeRow>
  );
}
