import { CircleCheckBig } from "lucide-react";
import CustomButton from "../../../Components/CustomButton";

export default function FormSubmitted({
  sendAnotherMessage,
}: {
  sendAnotherMessage: () => void;
}) {
  return (
    <div className="flex flex-col text-center items-center justify-center gap-5 h-full ">
      <CircleCheckBig className="w-30 h-30 text-[green]" />
      <h1 className="text-4xl text-white font-bold tracking-widest">
        Message Sent Successfully.
      </h1>
      <CustomButton handleClick={sendAnotherMessage}>
        Send Another Message
      </CustomButton>
    </div>
  );
}
