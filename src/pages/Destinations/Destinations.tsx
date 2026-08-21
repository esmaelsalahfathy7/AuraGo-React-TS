import { useState } from "react";
import { RotateCw } from "lucide-react";
import DestinationFilter from "./Components/DestinationFilter";
import DestiantionsCards from "./Components/DestiantionsCards";
import DestinationsProvider from "../../Contexts/DestinationsProvider";
import DestinationsHead from "./Components/DestinationsHead";
// import { useDestinationsData } from "../../hooks/useDestinationsData";

export default function Destinations() {
  // const {filterdData } = useDestinationsData()
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setIsLoadingMore(false);
    }, 3000);
  };

  return (
    <DestinationsProvider>
      <main className="destinations my-[120px]!">
        <div className="container px-3 mx-auto">
          <DestinationsHead />

          <DestinationFilter />

          <div className="content">
            <DestiantionsCards />

            <button
              className={`border-1 border-[#522301] ${isLoadingMore ? "bg-[#cc55000d]! border-main!" : ""} hover:bg-[#cc55000d]! hover:border-main! text-center my-7 mx-auto w-fit  text-white rounded-3xl  py-5! px-8! text-lg cursor-pointer duration-300 flex items-center gap-2`}
              onClick={handleLoadMore}
              disabled={isLoadingMore}
            >
              Load More Destinations
              <RotateCw
                className={`${isLoadingMore ? "animate-spinning" : ""} animation-[.3s]`}
              />
            </button>
          </div>
        </div>
      </main>
    </DestinationsProvider>
  );
}
