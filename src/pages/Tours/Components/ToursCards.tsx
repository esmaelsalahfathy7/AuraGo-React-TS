import { useToursData } from "../../../hooks/useToursData";
import TourCard from "./TourCard";

export default function ToursCards() {
  const { filteredData } = useToursData();
  return (
    <>
      <div className="content grid grid-cols-1 md:grid-cols-2 gap-10">
        {filteredData.length === 0
          ? "No Data To Show"
          : filteredData.map((card) => {
              return <TourCard key={card.id} cardInfo={card} />;
            })}
      </div>
    </>
  );
}
