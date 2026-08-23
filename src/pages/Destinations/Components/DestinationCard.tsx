import { ArrowRight, Heart, Star } from "lucide-react";
import { useState } from "react";
import { type DestinationCardData } from "../../../utilties/interfaces";
import CustomButton from "../../../Components/CustomButton";

export default function DestinationCard({
  cardData,
  handleCardChange,
}: {
  cardData: DestinationCardData;
  handleCardChange: (cardData: DestinationCardData) => void;
}) {
  const [isLiked, setIsLiked] = useState(cardData.isLiked);
  const handleLikeCard = () => {
    setIsLiked(!isLiked);
    handleCardChange({ ...cardData, isLiked: isLiked });
  };
  return (
    <>
      <div
        className="group card bg-[#cc55000d] flex flex-col p-5 rounded-xl duration-300 gap-5 border-1! border-[#522301]! hover:border-main!"
        data-region={cardData.region}
        onDoubleClick={handleLikeCard}
      >
        <div className="image relative overflow-hidden rounded-xl">
          <img
            src={cardData.image}
            alt=""
            className="w-full duration-300 group-hover:scale-[1.1]"
          />

          <Heart
            className={`icon ${isLiked ? "text-main" : ""} bg-[#381c08e8] absolute right-[10px] top-[10px] rounded-full text-[#dddddd2c] duration-500 cursor-pointer p-2 block w-[40px] h-[40px]`}
            onClick={handleLikeCard}
          />
        </div>
        <div className="card-info">
          <h3 className="flex justify-between text-lg m-0 text-main">
            {cardData.title}
            <span className="text-sm font-[500] flex items-center gap-2">
              <Star className="w-[20px] h-[20px]" /> {cardData.rate}
            </span>
          </h3>
          <p className="text-sm mt-2 text-text">{cardData.description}</p>
        </div>
        <CustomButton
          as="a"
          href={`/destinations/${cardData.id}`}
          variant="green"
          styleTailwind="p-4! scale-[1.04]!"
        >
          Explore <ArrowRight />
        </CustomButton>
      </div>
    </>
  );
}
