import { useBlogsData } from "../../../hooks/useBlogsData";

export default function BlogsFilter() {
  const filterItems = [
    { id: 0, title: "All Stories", value: "all" },
    { id: 1, title: "Adventure", value: "adventure" },
    { id: 2, title: "City Guides", value: "guides" },
    { id: 3, title: "Travel Tips", value: "tips" },
    { id: 4, title: "Gear Reviews", value: "review" },
  ];
  const { filter, onFilterChange } = useBlogsData();
  return (
    <>
      <div className="filter">
        <ul className="flex gap-4 border-b-1 border-[#3b200e] overflow-auto">
          {filterItems.map((item) => {
            return (
              <li
                key={item.id}
                data-type={item.value}
                className={`${filter === item.value ? "text-white! border-main!" : "hover:text-main"} duration-300 border-b-2 border-transparent px-2 py-4 text-npwrap cursor-pointer text-text`}
                onClick={onFilterChange}
              >
                {item.title}
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
