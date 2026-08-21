import GlowDot from "../../Components/GlowDot";
import ToursProvider from "../../Contexts/ToursProvider";
import Pagination from "./Components/Pagination";
import ToursCards from "./Components/ToursCards";
import ToursFilter from "./Components/ToursFilter";

export default function Tours() {
  return (
    <ToursProvider>
      <main className="tours my-[120px]!">
        <div className="container px-3 mx-auto flex flex-col gap-10">
          <div className="head flex flex-col gap-4">
            <GlowDot>Live Updates</GlowDot>
            <h1 className="text-white text-6xl m-0 text-main">
              Available <span className="text-main">Tours</span>
            </h1>
            <p className="m-0 text-lg leading-[1.6] max-w-[700px] text-text">
              Step into the future of travel. Discover our curated collection of
              high-tech expeditions and neon-lit cultural journeys across the
              globe.
            </p>
          </div>
          <ToursFilter />
          <ToursCards />

          <Pagination />
        </div>
      </main>
    </ToursProvider>
  );
}
