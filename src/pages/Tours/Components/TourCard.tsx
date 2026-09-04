import { MapPin } from "lucide-react";
import { type TourCardData } from "../../../utilties/interfaces";
import CustomButton from "../../../Components/CustomButton";
export default function TourCard({ cardInfo }: { cardInfo: TourCardData }) {
  return (
    <>
      <div className=" group card hover:border-secondary hover:shadow-[0_0_30px_0_#00f2ff4f] hover:shadow-[#00f2ff4f]! flex flex-col md:flex-row border-1 border-[#1e293b] bg-[#0f172a66] rounded-2xl overflow-hidden duration-300">
        <div className="image flex-1 overflow-hidden">
          <img
            src={cardInfo.image}
            alt=""
            className="w-full h-full object-cover duration-700 group-hover:scale-[1.1]"
          />
        </div>
        <div className="info flex-1 p-7 flex flex-col gap-5">
          <div className="location text-secondary flex gap-3 text-sm">
            <MapPin />
            {cardInfo.city}
          </div>
          <h3 className="m-0 text-secondary text-white text-[25px] duration-300">
            {cardInfo.title}
          </h3>
          <p className="m-0 text-[#ddd] text-base leading-[1.6]">
            {cardInfo.description}
          </p>
          <div className="details text-text flex justify-between">
            <div className="duration flex flex-col text-sm gap-3">
              <span>Duration</span>
              <span className="days text-white text-2xl">
                {cardInfo.duration} Days
              </span>
            </div>
            <div className="price flex flex-col text-sm gap-3 text-right">
              <span>From</span>
              <span className="value text-secondary text-2xl font-[600]">
                ${cardInfo.price}
              </span>
            </div>
          </div>

          <CustomButton
            styleTailwind="p-5! text-center! font-bold text-black! bg-white! hover:bg-[#9f9f9f]! shadow-none!"
            as="a"
            href={`/tours/${cardInfo.id}`}
          >
            View Details
          </CustomButton>
        </div>
      </div>
    </>
  );
}
