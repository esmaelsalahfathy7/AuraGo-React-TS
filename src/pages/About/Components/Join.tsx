import CustomButton from "../../../Components/CustomButton";
import LightShadow from "../../../Components/LightShadow";

export default function Join() {
  return (
    <>
      <section className="join bg-[#0e0e0e] relative overflow-hidden py-[100px]! px-0!">
        <LightShadow customStyle="bg-[#2f190ac7] h-full! w-[400px]! blur-[150px]! left-[50%] top-[50%] translate-[-50%]" />
        <div className="container mx-auto px-3 relative z-1 text-center flex flex-col items-center gap-[40px]">
          <h1 className="m-0 text-7xl text-white">Join the Adventure</h1>
          <p className="m-0 text-[#ddd] max-w-[700px] text-lg leading-[1.6]">
            We're always looking for explorers, thinkers, and builders to push
            the kinetic horizon further.
          </p>

          <CustomButton
            variant="skyblue"
            styleTailwind="w-fit px-7! py-5! rounded-4xl!"
          >
            Explorer Careers
          </CustomButton>
        </div>
      </section>
    </>
  );
}
