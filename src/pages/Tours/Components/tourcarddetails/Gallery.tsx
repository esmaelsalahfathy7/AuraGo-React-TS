import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import tour1 from "../../../../assets//tours-sec-1.png";
import tour2 from "../../../../assets/tours-sec-2.png";
import tour3 from "../../../../assets/tours-sec-3.png";
import tour4 from "../../../../assets/tours-sec-4.png";

const images = [tour1, tour2, tour3, tour4];

export default function Gallery() {
  const [currentImage, setCurrentImage] = useState(0);
  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };
  return (
    <>
      <section>
        <h1 className="text-2xl font-bold text-white text-6xl md:text-8xl max-w-2xl my-5">
          Tokyo Neon Night
        </h1>
        {/* 
              =========================
                Mobile Gallery
              ========================= */}
        <div className="relative h-[300px] overflow-hidden rounded-2xl md:hidden">
          <img
            src={images[currentImage]}
            alt={`Tokyo Neon Night ${currentImage + 1}`}
            className="w-full h-full object-cover transition-opacity duration-500"
          />

          {/* Previous Button */}
          <button
            type="button"
            onClick={prevImage}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/60"
          >
            <ChevronLeft size={22} />
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={nextImage}
            aria-label="Next image"
            className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/60"
          >
            <ChevronRight size={22} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentImage(index)}
                aria-label={`Go to image ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentImage === index ? "w-6 bg-white" : "w-2 bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>

        {/*
              =========================
                Desktop Gallery
              ========================= */}
        <div className="hidden h-[500px] grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-2xl md:grid md:gap-3">
          {/* Main Image */}
          <div className="col-span-2 row-span-2 overflow-hidden rounded-2xl">
            <img
              src={tour1}
              alt="Tokyo Neon Night"
              className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
            />
          </div>

          {/* Top Right Image 1 */}
          <div className="col-span-1 row-span-1 overflow-hidden rounded-2xl">
            <img
              src={tour2}
              alt="Tokyo Neon Night"
              className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
            />
          </div>

          {/* Top Right Image 2 */}
          <div className="col-span-1 row-span-1 overflow-hidden rounded-2xl">
            <img
              src={tour3}
              alt="Tokyo Neon Night"
              className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
            />
          </div>

          {/* Bottom Right Image */}
          <div className="col-span-2 row-span-1 overflow-hidden rounded-2xl">
            <img
              src={tour4}
              alt="Tokyo Neon Night"
              className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
            />
          </div>
        </div>
      </section>
    </>
  );
}
