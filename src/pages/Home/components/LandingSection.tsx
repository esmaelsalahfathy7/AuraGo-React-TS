import { Link } from "react-router";
import { CirclePlay, Rocket } from "lucide-react";
import GlowDot from "../../../Components/GlowDot";
import CustomButton from "../../../Components/CustomButton";
export default function LandingSection() {
  const landingBeforeElement = `before:blur-[2px] before:opacity-60 before:content-[""] before:absolute before:w-full before:h-full before:left-0 before:top-0 before:bg-linear-to-r before:from-black before:via-[#000000a1] before:to-[black]`;
  const mouseBeforeElement = `before:content-[""] before:animate-up-down before:absolute before:w-[4px] before:h-[8px] before:left-[50%] before:top-[5px] before:translate-x-[-50%] before:bg-main before:rounded-lg`;

  return (
    <>
      <div
        className={`${landingBeforeElement} landing max-w-full h-screen relative flex items-center text-white pt-[80px] bg-cover bg-center bg-[url(./Assets/landing.jpg)]`}
      >
        <div className="container px-3 mx-auto">
          <div className="content relative z-1 max-w-[600px] flex flex-col gap-5">
            <GlowDot>Now Boarding: 2026 Expeditions</GlowDot>
            <h1 className="text-6xl md:text-[100px] leading-[1] m-0">
              Explore the <span className="italic text-main">Unseen</span>
            </h1>
            <p className="text-xl m-0 leading-[1.6] text-text">
              Curated neon-lit experiences for the modern traveler. Discover the
              world's most vibrant landscapes through a lens of pure energy.
            </p>
            <div className="btns flex flex-col md:flex-row gap-3">
              <CustomButton variant="skyblue" href="/tours" as="a">
                <Rocket />
                Start You Tour
              </CustomButton>

              <Link
                className="experience custom-btn font-[600] text-lg px-6! py-4! bg-[#ffffff0d] border-1! border-[#b4b4b452]! backdrop-blur-xs hover:bg-[#ffffff29] flex items-center gap-2"
                to="/blogs"
              >
                <CirclePlay />
                View Experiance
              </Link>
            </div>
          </div>
          <div
            className={`${mouseBeforeElement}  border-1! border-main! invisible md:visible absolute bottom-[10px] left-[50%] -translate-x-[50%] w-[30px] h-[45px] rounded-4xl`}
          ></div>
        </div>
      </div>
    </>
  );
}
