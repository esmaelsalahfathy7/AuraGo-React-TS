import sectionCover from "../../../Assets/about.png";
import LightShadow from "../../../Components/LightShadow";

export default function Story() {
  return (
    <>
      <section className="story pt-[150px]! bg-[#0e0e0e] pb-[50px] relative overflow-hidden">
        <div className="container mx-auto px-3">
          <LightShadow customStyle="bg-secondary left-[30%] bottom-0" />
          <LightShadow customStyle="bg-[#432511] right-0 top-[40%]" />
          <div className="info flex flex-col gap-5 max-w-[650px]">
            <span className="text-[green] font-bold uppercase">Our Story</span>
            <h1 className="text-[50px] leading-[1] md:text-[100px] text-white m-0">
              AuraGo: The <span className="text-main">Future</span> of
              Exploration
            </h1>
            <p className="text-[#c1c1c1] text-xl leading-[1.6]">
              We don't just plan trips. We engineer energetic intersections
              between humanity and the world's most vibrant landscapes.
            </p>
          </div>
          <div className="image mt-[30px] rounded-2xl overflow-hidden z-1 relative">
            <img
              src={sectionCover}
              alt=""
              className="block w-full h-[400px] duration-900 object-cover hover:scale-[1.1]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
