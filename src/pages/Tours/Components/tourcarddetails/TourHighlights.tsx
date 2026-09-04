import React from "react";
import { Star } from "lucide-react";

export default function TourHighlights() {
  return (
    <>
      <div className="bg-[#1a1a1a] rounded-3xl p-10">
        {/* Header */}
        <div className="mb-8">
          <h5 className="text-md tracking-widest text-secondary uppercase">
            Expedition Highlights
          </h5>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Item */}
          <div className="flex items-start gap-4">
            {/* Icon */}
            <div className="shrink-0 w-12 h-12 rounded-xl bg-[#172F30] flex items-center justify-center text-secondary">
              <Star size={20} />
            </div>

            {/* Info */}
            <div>
              <h3 className="text-white font-medium text-base">
                Expert Local Guide
              </h3>

              <p className="text-[#adaaaa] text-sm mt-1 leading-relaxed">
                Explore Tokyo with an experienced local guide who knows the city
                beyond the typical tourist attractions.
              </p>
            </div>
          </div>

          {/* Item */}
          <div className="flex items-start gap-4">
            {/* Icon */}
            <div className="shrink-0 w-12 h-12 rounded-xl bg-[#172F30] flex items-center justify-center text-secondary">
              <Star size={20} />
            </div>

            {/* Info */}
            <div>
              <h3 className="text-white font-medium text-base">
                Authentic Experiences
              </h3>

              <p className="text-[#adaaaa] text-sm mt-1 leading-relaxed">
                Discover hidden gems, local food, and authentic experiences away
                from the usual tourist routes.
              </p>
            </div>
          </div>

          {/* Item */}
          <div className="flex items-start gap-4">
            {/* Icon */}
            <div className="shrink-0 w-12 h-12 rounded-xl bg-[#172F30] flex items-center justify-center text-secondary">
              <Star size={20} />
            </div>

            {/* Info */}
            <div>
              <h3 className="text-white font-medium text-base">
                Premium Access
              </h3>

              <p className="text-[#adaaaa] text-sm mt-1 leading-relaxed">
                Get exclusive access to carefully selected locations and
                experiences.
              </p>
            </div>
          </div>

          {/* Item */}
          <div className="flex items-start gap-4">
            {/* Icon */}
            <div className="shrink-0 w-12 h-12 rounded-xl bg-[#172F30] flex items-center justify-center text-secondary">
              <Star size={20} />
            </div>

            {/* Info */}
            <div>
              <h3 className="text-white font-medium text-base">
                Nightlife Experience
              </h3>

              <p className="text-[#adaaaa] text-sm mt-1 leading-relaxed">
                Experience Tokyo's vibrant nightlife through a curated selection
                of unique activities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
