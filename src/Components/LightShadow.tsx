export default function LightShadow({ customStyle }: { customStyle: string }) {
  return (
    <>
      <div
        className={`w-[200px] h-[200px] rounded-full blur-[200px] absolute ${customStyle}`}
      ></div>
    </>
  );
}
