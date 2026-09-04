import { Link } from "react-router";

import { ArrowLeft } from "lucide-react";
import Gallery from "./Gallery";
import ShortDetailsInfo from "./ShortDetailsInfo";
import TourHighlights from "./TourHighlights";
import TimeLine from "./TimeLine";
import TourBookingCard from "./TourBookingCard";
import RelatedTours from "./RelatedTours";

function TourGallery() {
  return (
    <div className="relative flex flex-col gap-15 container px-3 mx-auto my-[120px]!">
      <div>
        <Link
          to="/tours"
          className="text-sm text-gray-500 hover:text-secondary duration-300 flex items-center gap-2 w-fit"
        >
          <ArrowLeft size={20} />
          Back to Tours
        </Link>
        <Gallery />
      </div>

      <section className="grid grid-cols-1 gap-y-10 md:gap-x-20 md:grid-cols-3">
        <div className="col-span-2 flex flex-col gap-15">
          {/* Short Details Info Card */}
          <ShortDetailsInfo />
          {/* Tour Description */}
          <div className=" flex flex-col gap-6">
            {/* Heading */}
            <h1 className="text-white text-2xl md:text-3xl font-bold leading-tight ">
              The Kinetic Heartbeat of the East
            </h1>

            {/* Paragraphs - 2 columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <p className="text-[#adaaaa] text-base md:text-lg leading-widest">
                Dive into the luminous abyss of Tokyo after dark. This is not a
                standard architectural tour; it is a visceral immersion into the
                kinetic horizon of a city that never powers down. From the
                hidden, subterranean tachinomi (standing bars) of Shimbashi to
                the sky-high, neon-drenched arcades of Akihabara, every corner
                pulses with high-frequency energy.
              </p>

              <p className="text-[#adaaaa] text-base md:text-lg leading-widest">
                Experience an editorial-grade curation of Tokyo's nightlife. We
                bypass the tourist traps to deliver authentic encounters:
                late-night street food guided by local culinary savants,
                exclusive access to underground digital art installations, and
                curated synth-wave music experiences. Prepare to lose yourself
                in the vibrant, neon-lit labyrinth of the world's most
                electrifying metropolis.
              </p>
            </div>
          </div>
          {/* Tours Highlights */}
          <TourHighlights />
          {/* TimeLine  */}
          <TimeLine />
        </div>
        <div className="col-span-1">
          <TourBookingCard />
        </div>
      </section>

      {/* Related Tours */}
      <RelatedTours />
    </div>
  );
}

export default TourGallery;
