import tour1 from "../../../Assets/tour-1.png";
import tour2 from "../../../Assets/tour-2.png";
import SpecialHeading from "./SpecialHeading";

export default function ToursSection() {
  const shortListCards = [
    {
      id: 1,
      description:
        "A high-altitude journey through the glowing peaks of the Swiss Alps.",
      title: "Electric Alp Expedition",
      duration: "12 DAYS",
      price: "$4,200",
      image: tour1,
    },

    {
      id: 2,
      description:
        "Navigate the most neon-saturated districts with expert local guides.",
      title: "Cyberpunk Tokyo Tour",
      duration: "7 DAYS",
      price: "$2,800",
      image: tour2,
    },
  ];
  return (
    <>
      <section id="tours" className="tours py-[60px]">
        <div className="container px-3 mx-auto">
          <SpecialHeading
            heading="Signature Tours"
            description="Guided Adventures"
            navigation="tours"
            btnText="View All Tours"
            style="skyblue"
          />
          <div className="cards grid grid-cols-1 md:grid-cols-2 gap-5">
            {shortListCards.map((card) => {
              return <CustomHomeCardTours key={card.id} card={card} />;
            })}
          </div>
        </div>
      </section>
    </>
  );
}

function CustomHomeCardTours({
  card,
}: {
  card: {
    id: number;
    description: string;
    title: string;
    duration: string;
    price: string;
    image: string;
  };
}) {
  return (
    <>
      <div className="card  flex flex-col items-center lg:flex-row  gap-5 rounded-3">
        <div className="image flex-1 rounded-2xl overflow-hidden">
          <img
            src={card.image}
            alt=""
            className="w-full duration-400 object-cover"
          />
        </div>
        <div className="card-info flex-0 lg:flex-2 ">
          <h3 className="text-white m-0 text-2xl">{card.title}</h3>
          <p className="text-lg leading-[1.6] text-text">{card.description}</p>
          <div className="flex gap-4 text-main">
            <span>{card.duration}</span>
            <span>{card.price}</span>
          </div>
        </div>
      </div>
    </>
  );
}
