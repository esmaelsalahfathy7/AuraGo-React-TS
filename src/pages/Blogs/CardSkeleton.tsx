export default function CardSkeleton() {
  return (
    <>
      <div className="group card relative rounded-2xl overflow-hidden bg-[#3b200e9a] animate-pulse">
        <div className="aspect-square bg-[#703c1b8f]"></div>
        <div className="info text-text p-7 flex flex-col gap-5 ">
          <div className="m-0 h-3 bg-[#703c1b8f] rounded-sm"></div>
          <div className="m-0  rounded-md">
            <div className="h-2 w-[90%] bg-[#703c1b8f] rounded mb-3"></div>
            <div className="h-2 w-[70%] bg-[#703c1b8f] rounded"></div>
          </div>
          <div className="details flex flex-col md:flex-row justify-between gap-5 h-3 ">
            <div className="h-2 flex-1 bg-[#703c1b8f] rounded-sm"></div>
            <div className="h-2 flex-1 bg-[#703c1b8f] rounded-sm"></div>
          </div>
        </div>
      </div>
    </>
  );
}
