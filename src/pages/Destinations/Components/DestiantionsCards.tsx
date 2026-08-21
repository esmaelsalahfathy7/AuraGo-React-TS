import DestinationCard from "./DestinationCard";
import { useDestinationsData } from "../../../hooks/useDestinationsData";
import CardSkeleton from "../CardSkeleton";

export default function DestiantionsCards() {
  const { loading, filterdData, onCardChange } = useDestinationsData();
  return (
    <>
      <div className="cards grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-[60px]">
        {loading ? (
          <>
            {Array(4)
              .fill(null)
              .map((_, index) => {
                return <CardSkeleton key={index} />;
              })}
          </>
        ) : (
          <>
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
          </>
        )}
      </div>
    </>
  );
}
