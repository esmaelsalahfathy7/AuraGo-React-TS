export default function Journy() {
  return (
    <>
      <section className="journy bg-[#0e0e0e] py-[100px]! px-0!">
        <div className="container mx-auto px-3 flex flex-col text-center gap-[50px] text-white ">
          <div className="head">
            <h2 className="text-5xl m-0">Our Journey</h2>
            <p className="text-sm text-[#a8a8a8]">
              The evolution of AuraGo explorers
            </p>
          </div>
          <div className="years flex flex-col gap-[100px] items-center relative">
            <span className="bar bg-linear-to-b from-secondary to-main translate-x-[-50%] hidden md:block absolute w-[1px] h-full left-[50%] opacity-50 -translate-x-[50%]"></span>
            <Year>
              <Left
                title={"The Genesis"}
                description={`A group of tech-savvy explorers unites in 2024 to redefine what it
          means to truly discover a horizon.`}
                year={"2025"}
              />
            </Year>
            <Year>
              <Right
                title={"Kinetic Expansion"}
                description={`Scaling our protocols to 50+ uncharted territories across three
          continents.`}
                year={"2026"}
              />
            </Year>
          </div>
        </div>
      </section>
    </>
  );
}

function Year({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative z-1 flex flex-col md:flex-row items-center gap-[50px]">
      {children}
    </div>
  );
}

function Left({
  title,
  description,
  year,
}: {
  title: string;
  description: string;
  year: string;
}) {
  return (
    <>
      <div className="info order-2 md:order-1 text-right w-full md:w-[350px]">
        <h3 className="m-0 mb-[10px] text-2xl text-secondary">{title}</h3>
        <p className="text-[#a8a8a8] text-sm m-0">{description}</p>
      </div>
      <div className="circle order-1 md:order-2 border-secondary w-[50px] h-[50px] border-2 rounded-full flex justify-center items-center shrink-0">
        <span className="w-[13px] h-[13px] rounded-full bg-secondary shadow-skyblue-lg"></span>
      </div>
      <div className="year text-center order-3 md:order-3 text-6xl font-bold text-[#79777729] w-full md:w-[350px] md:text-left">
        {year}
      </div>
    </>
  );
}

function Right({
  title,
  description,
  year,
}: {
  title: string;
  description: string;
  year: string;
}) {
  return (
    <>
      <div className="year order-3 md:order-1 text-center text-6xl font-bold text-[#79777729] w-full md:w-[350px] md:text-right">
        {year}
      </div>
      <div className="circle order-1 md:order-2 border-main w-[50px] h-[50px] border-2 rounded-full flex justify-center items-center shrink-0">
        <span className="w-[13px] h-[13px] rounded-full shadow-orange-lg bg-main"></span>
      </div>
      <div className="info order-2 md:order-3 text-left w-full md:w-[350px]">
        <h3 className="m-0 mb-[10px] text-2xl text-main">{title}</h3>
        <p className="text-[#a8a8a8] text-sm m-0">{description}</p>
      </div>
    </>
  );
}
