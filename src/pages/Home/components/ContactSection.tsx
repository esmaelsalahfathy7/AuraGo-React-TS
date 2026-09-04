import join from "../../../Assets/join-us.jpg";
import CustomButton from "../../../Components/CustomButton";

export default function ContactSection() {
  return (
    <>
      <section id="contact" className="bg-main-light py-[60px] ">
        <div className="container px-3 mx-auto">
          <div className="relative z-0 px-4 py-4 md:py-12 text-center text-white rounded-3xl overflow-hidden">
            <img
              src={join}
              alt="Man Standing On A Bridge, Looking At A Nature View"
              className="absolute left-0 top-0 w-full h-full -z-1 object-cover brightness-[0.2]"
            />
            <div className="content max-w-[500px] m-auto">
              <h1 className="text-3xl md:text-5xl font-[600]">
                Contact the Experts
              </h1>
              <p className="text-lg leading-[1.8] my-8 text-text">
                Have questions? Join{" "}
                <span className="text-xl font-bold text-main">
                  50k+ travelers
                </span>{" "}
                getting exclusive access to hidden neon spots across the globe.
              </p>
              <div className="btns flex flex-col md:flex-row justify-center gap-5">
                <CustomButton
                  styleTailwind="p-5! flex-1"
                  variant="skyblue"
                  href={"/contact"}
                  as="a"
                >
                  Contact US
                </CustomButton>
                <CustomButton
                  styleTailwind="p-5! flex-1"
                  variant="orange"
                  href={"/register"}
                  as="a"
                >
                  Join Now
                </CustomButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
