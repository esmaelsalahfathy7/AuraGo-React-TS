import tour1 from "../../../Assets/tour-1.png";
import CustomButton from "../../../Components/CustomButton";

export default function AboutSection() {
  return (
    <>
      <section id="about" className="about bg-main-light py-[60px] py-[60px]!">
        <div className="container px-3 mx-auto  flex flex-col md:flex-row gap-[50px]">
          <div className="image flex-1 overflow-hidden rounded-2xl">
            <img src={tour1} alt="" className="w-full" />
          </div>
          <div className="info flex-[1.5]">
            <span className="tracking-[2px] text-xl font-[600] text-main">
              Our Philosophy
            </span>
            <h2 className="text-white font-[600] my-8 text-4xl md:text-6xl ">
              Redefining the Vibrant Path
            </h2>
            <p className="leading[1.6] text-lg mb-7 text-text">
              AuraGo was founded on the idea that travel should be
              high-fidelity. We don't just visit places; we immerse you in the
              energetic pulse of the world's most vivid destinations. Our
              missions are curated for those who seek the extraordinary.
            </p>

            <CustomButton
              styleTailwind="py-5! px-10! w-fit block"
              variant="skyblue"
              href={"/about"}
              as="a"
            >
              Learn More About Us
            </CustomButton>
          </div>
        </div>
      </section>
    </>
  );
}
