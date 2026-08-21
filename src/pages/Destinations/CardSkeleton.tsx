export default function CardSkeleton() {
  return (
    <>
      <div className="bg-[#cc55000d] flex flex-col p-5 rounded-xl  gap-5 border-1! border-[#522301]! animate-pulse">
        <div className="aspect-1/1 rounded-xl bg-[#703c1b8f]"></div>
        <div className="info text-text flex flex-col gap-5 ">
          <h3 className="m-0 h-3 bg-[#703c1b8f] rounded-sm"></h3>
          <p className="m-0 h-5 bg-[#703c1b8f] rounded-md"></p>
        </div>
        <button className="flex-1 py-8 bg-[#703c1b8f] rounded-lg"></button>
      </div>
    </>
  );
}
