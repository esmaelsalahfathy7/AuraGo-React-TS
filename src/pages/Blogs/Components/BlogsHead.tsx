import blogBg from "../../../Assets/blogs-bg.png";
import { ArrowRight } from "lucide-react";
import CustomButton from "../../../Components/CustomButton";

export default function BlogsHead() {
  const headBeforeElement = `before:absolute before:content-[""] before:w-full before:h-full before:left-0 before:top-0 before:-z-1 before:bg-linear-to-t before:from-[#23170f] before:via-[#23170f66] before:to-transparent`;
  return (
    <>
      <div
        className={`head shadow-xl shadow-[#1e1108] relative p-7 md:p-12 flex flex-col gap-5 rounded-2xl overflow-hidden ${headBeforeElement}`}
      >
        <img
          src={blogBg}
          alt=""
          className="absolute w-full h-full -z-2 left-0 top-0 object-cover opacity-60"
        />
        <span className="text-white bg-main py-1 px-3 rounded-2xl w-fit uppercase tracking-wider text-sm font-[600]">
          Featured Story{" "}
        </span>
        <h1 className="text-3xl md:text-6xl m-0 text-white">
          Neon Nights: The Cyberpunk Soul of Shinjuku
        </h1>
        <p className="m-0 text-[#ddd] text-lg ">
          Join us as we dive into the glowing labyrinth of Tokyo's most iconic
          district after dark.
        </p>
        <CustomButton
          variant="orange"
          styleTailwind="flex gap-2 items-center w-fit py-4 px-5 tracking-wider! font-[600]! text-sm"
        >
          Read Full Story
          <ArrowRight className="w-5 h-5" />
        </CustomButton>
      </div>
    </>
  );
}
