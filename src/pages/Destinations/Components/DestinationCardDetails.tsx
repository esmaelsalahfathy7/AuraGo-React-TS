import { Link, useParams } from "react-router";
import { useDestinationsData } from "../../../hooks/useDestinationsData";
import { ArrowLeft, Asterisk, CalendarDays, Compass, Star } from "lucide-react";
import dest1 from "../../../Assets/dest-gallery-1.jpg";
import dest2 from "../../../Assets/dest-gallery-2.jpg";
import dest3 from "../../../Assets/dest-gallery-3.jpg";
import dest4 from "../../../Assets/dest-gallery-4.jpg";
import { useEffect, useState } from "react";
import CardDetailsSkelton from "./CardDetailsSkelton";

export default function DestinationCardDetails() {
  const [loading, setLoading] = useState(true);
  const { filterdData } = useDestinationsData();
  const { id } = useParams();
  let cardData;
  if (id) {
    cardData = filterdData.find((ele) => {
      return +ele.id === +id;
    });
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading ? (
        <CardDetailsSkelton />
      ) : (
        <>
          <div className={`my-[120px] container mx-auto px-3`}>
            <Link
              to={`/destinations`}
              className="group flex text-sm items-center text-text gap-1 hover:text-secondary duration-300 mb-5"
            >
              <ArrowLeft className="w-5 h-5 group-hover:translate-x-[-3px] duration-200" />
              Back to Destinations
            </Link>
            <div className="flex flex-col  gap-20">
              <div className="group overflow-hidden rounded-[50px] relative ">
                <div
                  className={` bg-cover h-[614px] md:h-[819px]  duration-560  group-hover:scale-[1.04] `}
                  style={{ backgroundImage: `url(${cardData?.image})` }}
                >
                  <div className="absolute w-full h-full  bg-linear-to-t from-[#000000de] from-20% to-transparent to-90%"></div>
                </div>

                <div className="z-100 absolute bottom-20 flex flex-col  gap-4 w-full px-5 md:px-12">
                  <div className="flex gap-2 justify-center md:justify-start">
                    <span className="rounded-full text-xs px-2 py-1 text-secondary tracking-widest bg-[#00f4fe1a] border-1 border-[#00f4fe33]">
                      {cardData?.region.toUpperCase()}
                    </span>
                    <span className="rounded-full text-xs px-2 py-1 text-main tracking-widest bg-[#ff91581a] border-1 border-[#ff915833]">
                      {cardData?.region.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex flex-col md:flex-row items-center justify-between w-full gap-5">
                    <div className="text-center md:text-start">
                      <h1 className="text-4xl md:text-6xl font-bold text-white my-5">
                        {cardData?.title}
                      </h1>
                      <p className="text-text text-xl ">
                        {cardData?.description}
                      </p>
                    </div>
                    <div className="p-5 bg-[#131313c2] shadow-xl border-1 border-[#48484733] rounded-xl flex flex-col gap-3 ">
                      <div className="text-[#39ff14] font-bold flex items-center gap-2 justify-end text-2xl">
                        <Star size={20} strokeWidth={2.5} />
                        {cardData?.rate} / 5
                      </div>
                      <div className="text-text text-sm">(1,200+ reviews)</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-7 ">
                <div className="duration-300 bg-[#131313] hover:bg-[#1A1A1A] p-9 col-span-3 md:col-span-1">
                  <CalendarDays size={35} className="text-main" />
                  <h3 className="text-white text-xl font-semibold my-4">
                    Best Time to Visit
                  </h3>
                  <p className="text-text">
                    Spring (Cherry Blossoms) or Autumn (Maple Leaves) for the
                    most vibrant natural contrast against the dark architecture.
                  </p>
                </div>
                <div className="duration-300 bg-[#131313] border-[0.2px] border-transparent hover:border-secondary col-span-3 md:col-span-2 p-9 ">
                  <h3 className="text-white flex items-center gap-2 mb-8 text-2xl md:text-3xl font-semibold">
                    <Compass size={25} className="text-secondary" />
                    Curated Activities
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {Array(4)
                      .fill(null)
                      .map((_, index) => {
                        return (
                          <div
                            key={index}
                            className="rounded-full text-white bg-[#0E0E0E] font-semibold flex items-center gap-2 p-3 border-1 border-transparent hover:border-main duration-300 cursor-pointer "
                          >
                            <Asterisk className="text-main" />
                            Activity Index {index}
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>
              <div className="grid col-span-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-10 justify-center">
                  <h3 className="text-white text-4xl md:text-5xl font-semibold">
                    The Spiritual Core of Kansai
                  </h3>
                  <p className="text-text text-lg">
                    The temple districts of Kyoto represent more than just
                    ancient architecture; they are the pulsating spiritual heart
                    of Japan. By day, these sprawling complexes offer a window
                    into centuries of meditative practice and meticulous
                    landscape design.
                    <br />
                    <br />
                    As night falls, our exclusive AuraGo access transforms the
                    experience. Specialized lighting highlights intricate wooden
                    joints and golden adornments, casting long, dramatic shadows
                    that make the sacred spaces feel alive and dynamic—a perfect
                    harmony of stillness and energetic light.
                  </p>
                </div>
                <div className="flex justify-end overflow-hidden rounded-4xl">
                  <img src={cardData?.image} className="w-full" />
                </div>
              </div>

              <div>
                <h3>Visual Journey</h3>
                <div className="grid grid-cols-3 gap-5 auto-rows-[250px]">
                  <div
                    className="col-span-3 md:col-span-2 bg-cover bg-center border-1 border-transparent hover:border-secondary duration-200"
                    style={{ backgroundImage: `url("${dest1}")` }}
                  ></div>
                  <div
                    className="col-span-3 md:col-span-1 bg-cover bg-center border-1 border-transparent hover:border-main duration-200"
                    style={{ backgroundImage: `url("${dest2}")` }}
                  ></div>
                  <div
                    className="col-span-3 md:col-span-1 bg-cover bg-center border-1 border-transparent hover:border-main duration-200"
                    style={{ backgroundImage: `url("${dest3}")` }}
                  ></div>
                  <div
                    className="col-span-3 md:col-span-2 bg-cover bg-center border-1 border-transparent hover:border-secondary duration-200"
                    style={{ backgroundImage: `url("${dest4}")` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
