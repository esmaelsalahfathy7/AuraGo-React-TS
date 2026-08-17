import { useDestinationsData } from "../../../hooks/useDestinationsData";

export default function DestinationFilter() {
  const filterList = [
    { id: 0, region: "all", title: "All Regions" },
    { id: 1, region: "asia", title: "Asia" },
    { id: 2, region: "europe", title: "Europe" },
    { id: 3, region: "americas", title: "Americas" },
    { id: 4, region: "africa", title: "Africa" },
  ];
  const { filter, onChangeFilter } = useDestinationsData();

  return (
    <>
      <div className="filter my-7 flex overflow-auto gap-4">
        {filterList.map((list) => {
          return (
            <button
              key={list.id}
              data-region={list.region}
              className={`${filter === list.region ? "bg-main!" : "hover:bg-[#6d3914cc] bg-[#cc55000d] "} cursor-pointer text-white px-7! py-3! rounded-2xl! duration-300 text-nowrap border-1 border-[#522301]  `}
              onClick={onChangeFilter}
            >
              {list.title}
            </button>
          );
        })}
      </div>
    </>
  );
}
