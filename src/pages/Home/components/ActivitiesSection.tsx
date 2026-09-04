import { BaggageClaim, Building2, Camera, Gem } from "lucide-react";

export default function ActivitiesSection() {
  const iconStyle = `w-25 h-25 text-main duration-300 group-hover:scale-[1.3]`;
  const shortListCards = [
    {
      id: 0,
      icon: <BaggageClaim className={iconStyle} />,
      title: "Adventure",
      decription: "Push your limits",
    },
    {
      id: 1,
      icon: <Gem className={iconStyle} />,
      title: "Luxury",
      decription: "Pure indulgence",
    },
    {
      id: 2,
      icon: <Building2 className={iconStyle} />,
      title: "City Glow",
      decription: "Urban heartbeat",
    },
    {
      id: 3,
      icon: <Camera className={iconStyle} />,
      title: "Vibrant Art",
      decription: "Culture & colors",
    },
  ];
  return (
    <>
      <section className="bg-main-light py-[60px] ">
        <div className="container px-3 mx-auto">
          <h1 className="text-ecnter text-3xl md:text-5xl font-bold text-white my-9 text-center">
            Choose You Vibe
          </h1>
          <div className="cards  text-center grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 ">
            {shortListCards.map((card) => {
              return (
                <div
                  key={card.id}
                  className="card hover:border-main! flex flex-col justify-center items-center rounded-xl p-8 cursor-pointer border-1 border-transparent"
                >
                  {card.icon}
                  <h4 className="text-lg my-6 text-white">{card.title}</h4>
                  <p className="text-sm text-text">{card.decription}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
