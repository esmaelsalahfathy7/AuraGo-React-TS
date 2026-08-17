import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

export default function BackToLogIn() {
  return (
    <>
      <div className="group flex justify-center gap-1 items-center text-[#94a3b8] pt-5 text-sm border-t-1 border-[#242322]">
        <ArrowLeft className="duration-200 text-secondary translate-x-[-5px]" />
        <Link to="/login" className="duration-200 group-hover:text-secondary">
          {" "}
          Back To Login
        </Link>
      </div>
    </>
  );
}
