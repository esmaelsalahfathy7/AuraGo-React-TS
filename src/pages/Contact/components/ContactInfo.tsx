import { MailBadge, Phone } from "lucide-react";
import GlowDot from "../../../Components/GlowDot";

export default function ContactInfo() {
  return (
    <>
      <div className=" flex flex-col gap-7 flex-[1.5]">
        <GlowDot>support 24/7</GlowDot>
        <h3 className="text-5xl md:text-7xl m-0 text-white ">
          Let's Plan Your{" "}
          <span className="text-transparent block bg-clip-text! bg-linear-to-r from-main to-[#f7ba8f]">
            Next Escape.
          </span>
        </h3>
        <p className="text-lg leading-[1.6] m-0 max-w-[450px] text-text">
          Have questions about our expeditions or custom itineraries? Reach out
          to our travel experts and start your journey today.
        </p>
        <div className="contacts">
          <div className="group flex w-fit mb-4 gap-4 items-center">
            <span className="bg-[#73310261] p-2 rounded-xl">
              <MailBadge className="duration-300 text-main group-hover:text-white" />
            </span>
            <div>
              <h5 className="m-0 mb-1 uppercase font-[600] text-lg text-main">
                Email us
              </h5>
              <p className="text-white m-0 text-lg">hello@adventuretours.com</p>
            </div>
          </div>
          <div className=" group flex w-fit mb-4 gap-4 items-center">
            <span className="bg-[#73310261] p-2 rounded-xl">
              <Phone className="duration-300 text-main group-hover:text-white" />
            </span>
            <div>
              <h5 className="m-0 mb-1 uppercase font-[600] text-lg text-main">
                Call Us
              </h5>
              <p className="text-white m-0 text-lg">+201154940489</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
