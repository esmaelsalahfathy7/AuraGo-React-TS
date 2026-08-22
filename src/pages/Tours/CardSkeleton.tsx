export default function CardSkeleton() {
  return (
    <>
      <div className=" flex flex-col md:flex-row border-1 border-[#1e293b] bg-[#0f172a66] rounded-2xl overflow-hidden animate-pulse">
        <div className=" flex-1 overflow-hidden bg-[#703c1b8f]"></div>
        <div className="info flex-1 p-7 flex flex-col gap-5">
          <div className="w-20 h-2 rounded bg-[#703c1b8f]"></div>
          <div className="w-40 h-4 rounded bg-[#703c1b8f]"></div>
          <div>
            <div className="h-2 w-[100%] rounded mb-3  bg-[#703c1b8f]"></div>
            <div className="h-2 w-[100%] rounded mb-3  bg-[#703c1b8f]"></div>
            <div className="h-2 w-[100%] rounded mb-3  bg-[#703c1b8f]"></div>
            <div className="h-2 w-[40%] rounded bg-[#703c1b8f]"></div>
          </div>
          <div className="details text-text flex justify-between">
            <div className="duration flex flex-col text-sm gap-3">
              <div className="h-2 w-20 rounded bg-[#703c1b8f]"></div>
              <div className="h-10 w-20 rounded bg-[#703c1b8f]"></div>
            </div>
            <div className="price flex flex-col text-sm gap-3 text-right">
              <div className="h-2 w-20 rounded bg-[#703c1b8f]"></div>
              <div className="h-10 w-20 rounded bg-[#703c1b8f]"></div>
            </div>
          </div>

          <button className="h-20 rounded-xl bg-[#703c1b8f]"></button>
        </div>
      </div>
    </>
  );
}
