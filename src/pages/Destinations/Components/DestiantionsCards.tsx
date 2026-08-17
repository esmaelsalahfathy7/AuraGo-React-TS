import DestinationCard from "./DestinationCard";
import { useDestinationsData } from "../../../hooks/useDestinationsData";

export default function DestiantionsCards() {
  const { filterdData, onCardChange } = useDestinationsData();
  return (
    <>
      <div className="cards grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-[60px]">
        {filterdData.length === 0
          ? "No Data To Show"
          : filterdData.map((card) => {
              return (
                <DestinationCard
                  key={card.id}
                  cardData={card}
                  handleCardChange={onCardChange}
                />
              );
            })}
      </div>
    </>
  );
}
