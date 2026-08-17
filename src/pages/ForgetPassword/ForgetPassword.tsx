import { useState } from "react";
import { useNavigate } from "react-router";
import FormField from "../../Components/Auth/FormField";
import { Asterisk, MailBadge } from "lucide-react";
import CustomAuthHead from "../../Components/Auth/CustomAuthHead";
import CustomForm from "../../Components/Auth/CustomForm";
import BackToLogIn from "../../Components/Auth/BackToLogIn";
import CustomButton from "../../Components/CustomButton";

export default function ForgetPassword() {
  const iconStyle = ` group-focus-within:text-secondary absolute top-[50%] left-[15px] text-text translate-y-[-50%] duration-200`;

  const [emailAddress, setEmail] = useState("");
  const handleEmailChange = (newValue: string) => {
    setEmail(newValue);
  };
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (emailAddress === "") {
      alert("Can not Send A link To An Empty Email Address");
      return;
    }
    if (/\w+@\w+.(com|org|net)/.test(emailAddress)) {
      const timer = setTimeout(() => {
        setLoading(false);
        clearTimeout(timer);
        alert("ok");
        navigate("/ressetPassword");
      }, 3000);
    } else {
      alert("Invalid Email Address");
    }
  };
  return (
    <>
      <CustomAuthHead
        headTitle="Reset Your Password"
        headDescription="Enter your email address and we'll send you a link to reset your
            password."
      >
        <Asterisk className="w-30 h-30 text-secondary drop-shadow-[0px_0px_10px_#00f2ff]" />
      </CustomAuthHead>

      <CustomForm handleSubmit={handleSubmit}>
        {/* Email Address */}
        <FormField
          labelText={"Email Address"}
          inputName={"email"}
          inputPlaceHolder={"abc@example.com"}
          inputValue={emailAddress}
          onChange={handleEmailChange}
        >
          <MailBadge className={iconStyle} />
        </FormField>

        <CustomButton
          variant="skyblue"
          styleTailwind="py-4! hover:bg-[#02b9cd]"
        >
          {loading ? "" : "Send Reset Link"}
        </CustomButton>
      </CustomForm>

      <BackToLogIn />
    </>
  );
}
