export default function CardSkeleton() {
  return (
    <>
      <div className="flex flex-col p-5 rounded-xl  gap-5 border-4 border-[#301E13] animate-pulse">
        <div className="aspect-square rounded-xl bg-[#382215]"></div>
        <div className="info text-text flex flex-col gap-5 ">
          <div className="m-0 h-3 w-50 bg-[#382215] rounded-sm"></div>
          <div className="m-0 h-3 w-30 bg-[#382215] rounded-md"></div>
        </div>
        <button className="h-15 rounded-xl bg-[#382215]"></button>
      </div>
    </>
  );
}
