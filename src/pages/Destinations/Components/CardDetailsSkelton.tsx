export default function CardDetailsSkelton() {
  return (
    <div className={`my-[120px] container mx-auto px-3 animate-pulse`}>
      <div className="flex flex-col gap-20">
        <div className="group overflow-hidden rounded-[50px] relative ">
          <div
            className={` bg-cover h-[614px] md:h-[819px]  bg-[#1f1f1f] `}
          ></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-7 ">
          <div className=" bg-[#131313]  p-9 col-span-1">
            <div className="bg-[#1f1f1f] h-2 rounded-full w-[100px]"></div>
            <div className="flex flex-col gap-5 mt-8 ">
              <div className="bg-[#1f1f1f] h-2 rounded-full "></div>
              <div className="bg-[#1f1f1f] h-2 rounded-full "></div>
              <div className="bg-[#1f1f1f] h-2 rounded-full w-[60%]"></div>
            </div>
          </div>
          <div className="duration-300 bg-[#131313] col-span-1 md:col-span-2 p-9 ">
            <div className="bg-[#1f1f1f] h-2 rounded gap-2 mb-8 w-[200px]"></div>
            <div className="grid grid-cols-2 gap-5">
              {Array(4)
                .fill(null)
                .map((_, index) => {
                  return (
                    <div
                      key={index}
                      className="rounded-full bg-[#1f1f1f] p-3  "
                    ></div>
                  );
                })}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-10 justify-center">
            <div className="h-4 bg-[#1f1f1f] rounded-full w-[300px]"></div>

            <div className="flex flex-col gap-4">
              <div className="h-3 rounded-full bg-[#1f1f1f]"></div>
              <div className="h-3 rounded-full bg-[#1f1f1f]"></div>
              <div className="h-3 rounded-full bg-[#1f1f1f] w-[30%]"></div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="h-3 rounded-full bg-[#1f1f1f]"></div>
              <div className="h-3 rounded-full bg-[#1f1f1f]"></div>
              <div className="h-3 rounded-full bg-[#1f1f1f] w-[30%]"></div>
            </div>
          </div>
          <div className="flex justify-end overflow-hidden rounded-4xl">
            <div className="w-full h-[600px] bg-[#1f1f1f]"></div>
          </div>
        </div>

        <div>
          <div className="w-[100px] bg-[#1f1f1f] rounded-full"></div>
          <div className="grid grid-cols-3 gap-5 auto-rows-[250px]">
            <div className="col-span-3 md:col-span-2 w-full h-full bg-[#1f1f1f] "></div>
            <div className="col-span-3 md:col-span-1 w-full h-full bg-[#1f1f1f] "></div>
            <div className="col-span-3 md:col-span-1 w-full h-full bg-[#1f1f1f] "></div>
            <div className="col-span-3 md:col-span-2 w-full h-full bg-[#1f1f1f] "></div>
          </div>
        </div>
      </div>
    </div>
  );
}
