import React from "react";

export default function CustomAuthHead({
  headTitle,
  headDescription,
  children,
}: {
  headTitle: string;
  headDescription: string;
  children?: React.ReactNode;
}) {
  return (
    <>
      <div className="head flex flex-col items-center gap-5">
        {children}
        <div className="flex flex-col gap-3">
          <h1 className="text-white m-0 text-3xl">{headTitle}</h1>
          <p className="m-0 text-sm max-w-[300px] text-text!">{headDescription}</p>
        </div>
      </div>
    </>
  );
}
