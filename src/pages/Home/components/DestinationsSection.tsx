import temple from "../../../Assets/temple.jpg";
import morroco from "../../../Assets/moroco.jpg";
import lebanon from "../../../Assets/lebanon.jpg";
// import lebanon from "../../../Assets/lebanon.jpg";

import SpecialHeading from "./SpecialHeading";
import { CircleDollarSign, Clock } from "lucide-react";
export default function DestinationsSection() {
  const shortListCards = [
    {
      id: 0,
      country: "Egypt",
      title: "Pharaoh’s Silence",
      duration: "5 Days",
      price: "From $3,200",
      image: temple,
      special: "popular",
    },
    {
      id: 1,
      country: "Morocco",
      title: "Ancient Courtyard",
      duration: "7 Days",
      price: "From $2,450",
      image: morroco,
      special: "",
    },
    {
      id: 3,
      country: "Lebanon",
      title: "Tripoli Stone",
      duration: "4 Days",
      price: "From $850",
      image: lebanon,
      special: "new",
    },
  ];
  return (
    <>
      <section
        id="destinations"
        className="destinations  bg-main-light py-[60px]"
      >
        <div className="container px-3 mx-auto">
          <SpecialHeading
            heading="Top Destinations"
            description="Curated Collections"
            navigation="destinations"
            btnText="View All Destinations"
            style="skyblue"
          />
          <div className="content grid grid-cols-1 md:grid-cols-3 gap-3">
            {shortListCards.map((card) => {
              return <CustomHomeCardDestinations key={card.id} card={card} />;
            })}
          </div>
        </div>
      </section>
    </>
  );
}

function CustomHomeCardDestinations({
  card,
}: {
  card: {
    id: number;
    country: string;
    title: string;
    duration: string;
    price: string;
    image: string;
    special: string;
  };
}) {
  let cardBeforeElement = `before:absolute before:left-[12px] before:top-[12px] before:text-xs before:uppercase before:py-1 before:px-2 before:rounded-lg before:font-[600] before:leading-[100%]`;
  if (card.special === "new") {
    cardBeforeElement += ` before:content-["new"] before:bg-secondary before:text-black`;
  } else if (card.special === "popular") {
    cardBeforeElement += ` before:content-["Popular"] before:bg-main before:text-white`;
  }
  const cardAfterElement = `after:content-[""] after:w-full after:h-full after:absolute after:left-0 after:-z-1 after:bottom-0 after:bg-linear-to-t after:from-black after:to-transparent`;
  return (
    <div
      className={`${cardAfterElement} ${cardBeforeElement} group card aspect-3/4 bg-linear-to-r from-black to-transparent rounded-xl overflow-hidden relative z-1 cursor-pointer`}
    >
      <img
        src={card.image}
        alt="Card That Show Photo Of The City"
        className="group-hover:scale-[1.1] w-full block absolute -z-1 h-full object-cover duration-600 "
      />
      <div className="card-info p-6 absolute left-0 bottom-0 w-full">
        <span className="text-main">{card.country}</span>
        <h4 className="text-white my-3 text-lg">{card.title}</h4>
        <div className="flex justify-between items-cetner">
          <span className="flex items-center gap-2 text-sm m-0 text-text">
            <Clock /> {card.duration}
          </span>
          <span className="flex items-center gap-2 text-sm m-0 text-text">
            <CircleDollarSign /> {card.price}
          </span>
        </div>
      </div>
    </div>
  );
}
