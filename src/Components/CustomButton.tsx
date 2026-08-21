import React from "react";
import { Link } from "react-router";

type ButtonProps = {
  children: React.ReactNode;
  variant?: "orange" | "skyblue" | "green";
  as?: "button" | "a";
  href?: string;
  styleTailwind?: string;
  handleClick?: () => void;
};

export default function CustomButton({
  children,
  variant = "orange",
  as = "button",
  href = "",
  styleTailwind = "",
  handleClick,
}: ButtonProps) {
  const basicStyle = `border-none  rounded-xl px-4 py-3 cursor-pointer duration-300 tracking-[1.5px] uppercase flex items-center justify-center gap-2`;
  const variants = {
    orange: `bg-main text-white font-[500] hover:bg-main-dark shadow-orange`,
    skyblue: `bg-secondary text-black font-bold hover:scale-[1.03] hover:shadow-skyblue-lg`,
    green: `font-[600] bg-[#39ff14] shadow-green hover:shadow-green-lg`,
  };

  const className = `${styleTailwind} ${basicStyle} ${variants[variant]} `;
  if (as === "a") {
    return (
      <Link to={href} className={className}>
        {children}
      </Link>
    );
  } else {
    return (
      <>
        <button className={className} onClick={handleClick}>
          {children}
        </button>
      </>
    );
  }
}
