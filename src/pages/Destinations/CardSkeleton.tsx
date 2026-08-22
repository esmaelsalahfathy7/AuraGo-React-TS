export default function CardSkeleton() {
  return (
    <>
      <div className="bg-[#cc55000d] flex flex-col p-5 rounded-xl  gap-5 border-1! border-[#522301]! animate-pulse">
        <div className="aspect-square rounded-xl bg-[#703c1b8f]"></div>
        <div className="info text-text flex flex-col gap-5 ">
          <div className="m-0 h-3 w-50 bg-[#703c1b8f] rounded-sm"></div>
          <div className="m-0 h-3 w-30 bg-[#703c1b8f] rounded-md"></div>
        </div>
        <button className="h-15 rounded-xl bg-[#703c1b8f]"></button>
      </div>
    </>
  );
}
