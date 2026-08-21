import { CloudLightning, TowerControl } from "lucide-react";

export default function Mission() {
  return (
    <>
      <section className="mission py-[100px]! px-0">
        <div className="container px-3 mx-auto">
          <h1 className="head m-0 absolute text-[90px] md:text-[150px] text-[#8d8d8d1c] max-w-full">
            Mission
          </h1>
          <div className="relative z-1 text-[white] flex flex-col md:flex-row gap-[30px]">
            <MissionInfo />

            <div className="features flex flex-col gap-5 md:flex-row text-center md:text-start flex-1 md:justify-end">
              <div
                className={`feat p-7 rounded-2xl duration-300 bg-[#1a1a1a] flex flex-col justify-end gap-4 hover:bg-[#45230b75]!`}
              >
                <CloudLightning className="w-15 h-15 text-main" />
                <h3 className="m-0 text-xl">High Energy</h3>
                <p className="m-0 text-sm text-[#c1c1c1]">
                  Active exploration that fuels the soul.
                </p>
              </div>

              <div
                className={`feat p-7 rounded-2xl duration-300 bg-[#1a1a1a] flex flex-col justify-end gap-4 hover:bg-[#11bec721]!`}
              >
                <TowerControl className="w-15 h-15 text-secondary" />
                <h3 className="m-0 text-xl">Tech-Forward</h3>
                <p className="m-0 text-sm text-[#c1c1c1]">
                  Protocol-driven destination sourcing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function MissionInfo() {
  return (
    <div className="info flex flex-col gap-5 flex-1 my-[50px] mx-0">
      <h2 className="m-0 text-5xl">Our Core Protocol</h2>
      <q className="text-xl leading-[1.6] m-0">
        To bring the most energetic and vibrant travel experiences to life
        through kinetic horizon protocols.
      </q>
      <div className="flex items-center gap-4">
        <span className="w-[100px] h-[3px] bg-secondary"></span>
        <p className="text-sm text-secondary">BEYOND THE MAP</p>
      </div>
    </div>
  );
}
