import { useToursData } from "../../../hooks/useToursData";
import SortToursData from "./SortToursData";

export default function ToursFilter() {
  const filterList = [
    { id: 0, title: "All Tours", type: "all" },
    { id: 1, title: "Adventure", type: "adventure" },
    { id: 2, title: "Cultural", type: "cultural" },
    { id: 3, title: "Relaxation", type: "relax" },
    { id: 4, title: "Nightlife", type: "nightLife" },
  ];
  const { filter, onChangeFilter } = useToursData();
  return (
    <>
      <div className="filter flex flex-col md:flex-row justify-between gap-5 items-center">
        <div className="flex gap-4 overflow-auto max-w-full">
          {filterList.map((list) => {
            return (
              <button
                key={list.id}
                data-type={list.type}
                className={`${filter === list.type ? "bg-main" : "hover:bg-[#3c5887]!"} text-white rounded-xl uppercase duration-300 bg-[#1e293b80] p-4! border-1! border-[#3341554d]! text-nowrap text-base! font-[600] cursor-pointer`}
                onClick={onChangeFilter}
              >
                {list.title}
              </button>
            );
          })}
        </div>
        <SortToursData />
      </div>
    </>
  );
}
