import React from "react";

export default function GlowDot({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="boarding text-main bg-[#a2430021] rounded-2xl px-3 py-2 w-fit border-1 border-[#a2440045] uppercase flex items-center gap-1">
        <span className="inline-flex relative">
          <span className="bg-main w-[10px] h-[10px] rounded-full"></span>
          <span className="bg-main w-[10px] h-[10px] rounded-full absolute left-0 top-0 opacity-70 animate-flashing"></span>
        </span>
        {children}
      </div>
    </>
  );
}
