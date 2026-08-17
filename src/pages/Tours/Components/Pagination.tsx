import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination() {
  const listStyle = `hover:bg-[#1c222b] rounded-2xl border-1 border-[#334155] w-[40px] h-[40px] flex justify-center items-center cursor-pointer duration-300 text-lg font-[500]`;
  return (
    <>
      <div className="other ">
        <ul className="flex gap-3 justify-center items-center text-[#7f7f7f]">
          <li className={listStyle}>
            <ChevronLeft />
          </li>
          <li className={`text-white bg-main ${listStyle}`}>1</li>
          <li className={listStyle}>2</li>
          <li className={listStyle}>3</li>
          ...
          <li className={listStyle}>12</li>
          <li className={listStyle}>
            <ChevronRight />
          </li>
        </ul>
      </div>
    </>
  );
}
