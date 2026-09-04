import { BsStarFill } from "react-icons/bs";

export default function ShortDetailsInfo() {
  return (
    <>
      <div
        className={`relative group  bg-[#1a1a1a] overflow-hidden rounded-2xl duration-300 `}
      >
        <div
          className="
      absolute inset-0
      bg-[linear-gradient(to_bottom_right,#ff91580d,transparent,#00f4fe0d)]
      opacity-0
      transition-opacity duration-500
      group-hover:opacity-100
    "
        />

        <div className="grid grid-cols-2 relative md:grid-cols-4 gap-4 bg-transparent z-12  p-8 ">
          {/* Duration */}
          <div className="flex flex-col gap-1">
            <span className="text-[#adaaaa] text-sm">Duration</span>
            <span className="text-white font-medium">5 Days</span>
          </div>

          {/* Group Size */}
          <div className="flex flex-col gap-1">
            <span className="text-[#adaaaa] text-sm">Group Size</span>
            <span className="text-white font-medium">Max 10</span>
          </div>

          {/* Activity Level */}
          <div className="flex flex-col gap-1">
            <span className="text-[#adaaaa] text-sm">Activity Level</span>
            <span className="text-white font-medium">Moderate</span>
          </div>

          {/* Rating */}
          <div className="flex flex-col gap-1">
            <span className="text-[#adaaaa] text-sm">Rating</span>
            <div className="flex ">
              {Array(5)
                .fill(0)
                .map((_, index) => (
                  <span
                    key={index}
                    className="text-white font-medium text-yellow-400"
                  >
                    <BsStarFill size={20} />
                  </span>
                ))}

              {Array(0)
                .fill(0)
                .map((_, index) => (
                  <span key={index} className="text-white font-medium">
                    ★
                  </span>
                ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
