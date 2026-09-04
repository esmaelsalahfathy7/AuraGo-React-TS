import { useState } from "react";
const days = [
  {
    title: "Arrival & Neon Baptism",
    details:
      "Arrive in Tokyo and begin your journey through the city's vibrant neon streets.",
  },
  {
    title: "Digital Tokyo",
    details:
      "Explore Tokyo's digital art scene and discover immersive underground experiences.",
  },
  {
    title: "Shibuya After Dark",
    details:
      "Experience the energy of Shibuya, local food, hidden bars, and nightlife.",
  },
  {
    title: "Departure",
    details:
      "Enjoy your final morning in Tokyo before departing with unforgettable memories.",
  },
];
export default function TimeLine() {
  const [activeDay, setActiveDay] = useState<number | null>(0);

  return (
    <>
      <div>
        {/* Header */}
        <h2 className="text-white text-3xl md:text-4xl font-semibold mb-10">
          The Trajectory
        </h2>

        {/* Timeline */}
        <div className="relative">
          {days.map((day, index) => {
            const dayNumber = String(index + 1).padStart(2, "0");
            const isActive = activeDay === index;
            const isFirst = index === 0;
            const isLast = index === days.length - 1;

            const colorClass = isFirst
              ? "text-[#00F4FE] border-[#00F4FE]"
              : isLast
                ? "text-[#adaaaa] border-[#adaaaa]"
                : "text-main border-main";

            return (
              <div
                key={dayNumber}
                className="relative flex gap-5 pb-10 last:pb-0 cursor-pointer group"
                onClick={() => setActiveDay(index)}
              >
                {/* Timeline line */}
                {!isLast && (
                  <div className="absolute left-[7px] top-4 h-full w-px bg-[#333]" />
                )}

                {/* Circle */}
                <div
                  className={`
                  relative z-10 mt-1
                  w-4 h-4 shrink-0 rounded-full border-2
                  transition-all duration-300
                  ${colorClass}
                  ${
                    isActive
                      ? "bg-current scale-110"
                      : "bg-transparent group-hover:scale-110"
                  }
                `}
                />

                {/* Content */}
                <div
                  className={`
                        
                  flex-1
                  transition-opacity duration-300
                  ${
                    isActive
                      ? "opacity-100"
                      : "opacity-60 group-hover:opacity-100"
                  }
                `}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`
                    text-sm font-medium tracking-wide
                    ${colorClass.split(" ")[0]}
                    
                  `}
                    >
                      Day {dayNumber}
                    </span>

                    <h3
                      className={`text-white text-lg font-medium  duration-300 `}
                    >
                      {day.title}
                    </h3>
                  </div>
                  {/* Details */}
                  <div
                    className={`
                    grid transition-all duration-300
                    ${
                      isActive
                        ? "grid-rows-[1fr] opacity-100 mt-3"
                        : "grid-rows-[0fr] opacity-0"
                    }
                  `}
                  >
                    <div className="overflow-hidden">
                      <p className="text-[#adaaaa] text-sm leading-relaxed max-w-xl">
                        {day.details}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
