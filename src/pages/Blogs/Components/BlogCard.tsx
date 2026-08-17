import { Link } from "react-router";
import { type BlogCardData } from "../../../utilties/interfaces";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
export default function BlogCard({ card }: { card: BlogCardData }) {
  return (
    <>
      <div className="group card relative rounded-2xl overflow-hidden bg-[#3b200e9a]">
        <span className="absolute text-main left-[20px] top-[20px] uppercase bg-[#3b200e] py-1 px-2 rounded-xl text-sm z-1030">
          {card.category}
        </span>
        <div className="image overflow-hidden">
          <img
            src={card.image}
            alt=""
            className="w-full duration-500 group-hover:scale-[1.1]"
          />
        </div>
        <div className="info text-text p-7 flex flex-col gap-5 ">
          <h3 className="m-0 text-white duration-300 text-lg group-hover:text-main">
            {card.title}
          </h3>
          <p className="m-0 text-base ">{card.description}</p>
          <div className="details flex flex-col md:flex-row justify-between gap-5 text-sm">
            <div className="flex gap-5 justify-between  items-center">
              <span className="inline-flex items-center gap-1">
                <CalendarDays className="w-4 h-4 flex " />
                {card.postDay}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-4 h-4 flex " />
                {card.postedFrom}
              </span>
            </div>
            <Link
              to="/"
              className="flex items-center gap-2 text-main text-shadow-sm text-shadow-main"
            >
              Read Article
              <ArrowRight className="group-hover:translate-x-[5px] duration-300" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
