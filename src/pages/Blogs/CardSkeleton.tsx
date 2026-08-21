export default function CardSkeleton() {
  return (
    <>
      <div className="group card relative rounded-2xl overflow-hidden bg-[#3b200e9a] animate-pulse">
        <div className="aspect-1/1 bg-[#703c1b8f]"></div>
        <div className="info text-text p-7 flex flex-col gap-5 ">
          <h3 className="m-0 h-3 bg-[#703c1b8f] rounded-sm"></h3>
          <p className="m-0 h-5 bg-[#703c1b8f] rounded-md"></p>
          <div className="details flex flex-col md:flex-row justify-between gap-5 h-3 ">
            <div className="h-3 flex-1 bg-[#703c1b8f] rounded-sm"></div>
            <div className="h-3 flex-1 bg-[#703c1b8f] rounded-sm"></div>
          </div>
        </div>
      </div>
    </>
  );
}
