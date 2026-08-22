import { useToursData } from "../../../hooks/useToursData";
import TourCard from "./TourCard";
import CardSkeleton from "../CardSkeleton";
export default function ToursCards() {
  const { loading, filteredData } = useToursData();
  return (
    <>
      <div className="content grid grid-cols-1 md:grid-cols-2 gap-10">
        {loading ? (
          <>
            {Array(4)
              .fill(null)
              .map((_, index) => (
                <CardSkeleton key={index} />
              ))}
          </>
        ) : (
          <>
            {filteredData.length === 0
              ? "No Data To Show"
              : filteredData.map((card) => {
                  return <TourCard key={card.id} cardInfo={card} />;
                })}
          </>
        )}
      </div>
    </>
  );
}
