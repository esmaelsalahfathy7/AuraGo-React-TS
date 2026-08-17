import React, { useState } from "react";
import { Send } from "lucide-react";
import { type Message } from "../../../utilties/interfaces";
import CustomButton from "../../../Components/CustomButton";
export default function ContactForm() {
  const formBeforeElement = `before:content-[""] before:absolute before:left-0 before:top-0 before:w-full before:h-full before:bg-[#2f1504] before:blur-[15px] before:-z-1`;
  const [message, setMessage] = useState<Message>({
    id: crypto.randomUUID(),
    email: "",
    name: "",
    content: "",
    date: 0,
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { value, name } = e.target;
    setMessage({ ...message, [name]: value, date: Date.now() });
  };

  const handleMessageSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const disableSend =
      message.name === "" || message.email === "" || message.content === "";
    if (disableSend) {
      alert("you must fill all fields");
      return;
    }
    setIsLoading(true);

    setTimeout(() => {
      setMessage({
        id: crypto.randomUUID(),
        email: "",
        name: "",
        content: "",
        date: Date.now(),
      });
      setIsLoading(false);
    }, 2000);
  };

  return (
    <>
      <form
        onSubmit={handleMessageSubmit}
        className={`${formBeforeElement} relative flex-1 flex flex-col gap-5 p-5 md:p-10 bg-[#55290a75] border-1 border-[#89461670] rounded-xl`}
      >
        <div>
          <label className="block mb-2 uppercase text-sm text-main">
            Full Name
          </label>
          <input
            type="text"
            name="name"
            placeholder="Esmael Salah"
            value={message.name}
            onChange={handleInputChange}
            className="focus:border-main w-full p-4 rounded-xl border-1 border-[#cc550033] bg-[#23170f80] text-white outline-none text-sm duration-300"
          />
        </div>
        <div>
          <label className="block mb-2  uppercase text-sm text-main">
            Email Address
          </label>
          <input
            type="text"
            name="email"
            placeholder="abc@example.com"
            value={message.email}
            onChange={handleInputChange}
            className="focus:border-main w-full p-4 rounded-xl border-1 border-[#cc550033] bg-[#23170f80] text-white outline-none text-sm duration-300"
          />
        </div>
        <div>
          <label className="block mb-2  uppercase text-sm text-main">
            Your Message
          </label>
          <textarea
            name="content"
            placeholder="Tell Us About Your Travel Plan..."
            value={message.content}
            onChange={handleInputChange}
            className="focus:border-main resize-none h-[120px] w-full p-4 rounded-xl border-1 border-[#cc550033] bg-[#23170f80] text-white outline-none text-sm duration-300"
          ></textarea>
        </div>
        <CustomButton
          variant="green"
          styleTailwind="p-5! flex justify-center gap-1"
        >
          {isLoading ? "Sending ..." : "Send Message"}
          <Send />
        </CustomButton>
      </form>
    </>
  );
}
