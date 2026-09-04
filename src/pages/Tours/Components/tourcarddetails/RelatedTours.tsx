import { useNavigate } from "react-router";
import { useToursData } from "../../../../hooks/useToursData";
import { ArrowRight, MapPin } from "lucide-react";

export default function RelatedTours() {
  const { filteredData } = useToursData();
  const navigate = useNavigate();
  return (
    <>
      <section>
        <h1 className="text-white text-4xl font-bold">Extend the Horizon</h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
          {filteredData.slice(0, 3).map((tour) => (
            <div
              key={tour.id}
              className="group bg-[#1a1a1a] rounded-3xl overflow-hidden shadow-3xl cursor-pointer"
              onClick={() => {
                navigate(`/tours/${tour.id}`);
              }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />

                {/* Location + Title */}
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="mb-2 flex items-center gap-1.5 text-sm text-white/80">
                    <MapPin size={15} />
                    <span>{tour.city}</span>
                  </div>

                  <h3 className="text-xl font-semibold text-white group-hover:text-secondary transition-all duration-300">
                    {tour.title}
                  </h3>
                </div>
              </div>

              {/* Price + Arrow */}
              <div className="flex items-center justify-between px-5 py-6">
                <div>
                  <p className="text-xs text-gray-400">Starting from</p>

                  <p className="mt-1 text-lg font-semibold text-white">
                    ${tour.price}
                  </p>
                </div>

                <button
                  type="button"
                  className="flex items-center justify-center rounded-full text-main transition-all duration-300 group-hover:translate-x-1 cursor-pointer"
                  aria-label={`View ${tour.title} details`}
                >
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
