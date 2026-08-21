import React, { useState } from "react";
import { Asterisk, Send } from "lucide-react";
import { type Message } from "../../../utilties/interfaces";
import CustomButton from "../../../Components/CustomButton";
import FormSubmitted from "./FormSubmitted";
export default function ContactForm() {
  const formBeforeElement = `before:content-[""] before:absolute before:left-0 before:top-0 before:w-full before:h-full before:bg-[#2f1504] before:blur-[15px] before:-z-1`;
  const [message, setMessage] = useState<Message>({
    id: crypto.randomUUID(),
    email: "",
    name: "",
    content: "",
    date: 0,
  });
  const [errors, setErrors] = useState<Partial<Message>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { value, name } = e.target;
    setMessage({ ...message, [name]: value, date: Date.now() });
  };

  const handleMessageSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errors: Partial<Message> = {};
    if (message.name.trim() === "") {
      errors.name = "Full name is required";
    }
    if (message.email.trim() === "") {
      errors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^/s@]+.[^/s@]/.test(message.email)) {
      errors.email = "Unknoen email address format (example@aurago.com)";
    }
    if (message.content.trim() === "") {
      errors.content = "Message content is required";
    } else if (message.content.length < 10) {
      errors.content = "Message content must be 10 characters or more";
    }

    if (errors) {
      setErrors(errors);
      return;
    } else {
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
        setIsSubmitted(true);
      }, 2000);
    }
  };

  const handleResetContactForm = () => {
    setIsSubmitted(false);
  };

  return (
    <div className="relative flex-1 bg-[#89461670] backdrop-blur-[1px] border-1 border-[#89461670] rounded-xl p-5 md:p-10">
      {isSubmitted ? (
        <FormSubmitted sendAnotherMessage={handleResetContactForm} />
      ) : (
        <form
          onSubmit={handleMessageSubmit}
          className={`${formBeforeElement}  flex flex-col gap-5  `}
        >
          <div>
            <label className="block mb-2  text-sm text-white flex items-center gap-1">
              Full Name <Asterisk className="w-4 h-4" />
            </label>
            <input
              type="text"
              name="name"
              placeholder="Esmael Salah"
              value={message.name}
              onChange={handleInputChange}
              className={`focus:border-main w-full p-4 placeholder:text-[#8E939E] rounded-xl border-1 border-[#cc550033] bg-[#23170f80] text-white outline-none text-xs duration-300 ${errors?.name ? "duration-0 border-[#ff2056]!" : ""}`}
            />
            <p className="text-xs mt-2 text-[#ff2056] font-bold">
              {errors.name && errors.name}
            </p>
          </div>
          <div>
            <label className="block mb-2  text-sm text-white flex items-center gap-1">
              Email Address <Asterisk className="w-4 h-4" />
            </label>
            <input
              type="text"
              name="email"
              placeholder="abc@example.com"
              value={message.email}
              onChange={handleInputChange}
              className={`focus:border-main w-full p-4 placeholder:text-[#8E939E] rounded-xl border-1 border-[#cc550033] bg-[#23170f80] text-white outline-none text-xs duration-300 ${errors?.email ? "duration-0 border-[#ff2056]!" : ""}`}
            />
            <p className="text-xs mt-2 text-[#ff2056] font-bold">
              {errors.email && errors.email}
            </p>
          </div>
          <div>
            <label className="block mb-2 text-sm text-[#cad5e2] flex items-center gap-1">
              Your Message <Asterisk className="w-4 h-4" />
            </label>
            <textarea
              name="content"
              placeholder="Tell Us About Your Travel Plan..."
              value={message.content}
              onChange={handleInputChange}
              className={`resize-none h-[120px] placeholder:text-[#8E939E] focus:border-main w-full p-4 rounded-xl border-1 border-[#cc550033] bg-[#23170f80] text-white outline-none text-xs duration-300 ${errors?.content ? "duration-0 border-[#ff2056]!" : ""}`}
            ></textarea>
            <p className="text-xs mt-2 text-[#ff2056] font-bold">
              {errors.content && errors.content}
            </p>
          </div>
          <CustomButton
            variant="green"
            styleTailwind="p-5! flex justify-center gap-1"
          >
            {isLoading ? (
              "Sending ..."
            ) : (
              <>
                Send Message
                <Send />
              </>
            )}
          </CustomButton>
        </form>
      )}
    </div>
  );
}
