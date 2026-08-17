import CustomButton from "../../../Components/CustomButton";

export default function SpecialHeading({
  heading,
  description,
  btnText,
  navigation,
  style,
}: {
  heading: string;
  description: string;
  btnText: string;
  navigation: string;
  style: string;
}) {
  return (
    <>
      <div
        className={`special-heading ${style} flex flex-col items-start gap-4 md:justify-between md:items-end md:flex-row mb-6`}
      >
        <div>
          <span className="tracking-[2px] text-main">{description}</span>
          <h1 className="text-3xl md:text-5xl font-[600] mt-4 text-white">
            {heading}
          </h1>
        </div>

        <CustomButton variant="skyblue" as="a" href={`/${navigation}`}>
          {btnText}
        </CustomButton>
      </div>
    </>
  );
}
