import { useNavigate } from "react-router";
import FormField from "../../Components/Auth/FormField";
import { useState } from "react";
import { Lock, MailBadge, Shield, User } from "lucide-react";
import LinkAccountExternally from "../../Components/Auth/LinkAccountExternally";
import CustomForm from "../../Components/Auth/CustomForm";
import CustomButton from "../../Components/CustomButton";

export default function Register() {
  const iconStyle = ` group-focus-within:text-secondary absolute top-[50%] left-[15px] text-text translate-y-[-50%] duration-200`;

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [newUserData, setNewUserData] = useState({
    id: crypto.randomUUID(),
    fullName: "",
    email: "",
    password: "",
    confirmpassword: "",
    dateCreated: 0,
  });

  const handleInputChange = (value: string, name: string) => {
    setNewUserData({ ...newUserData, [name]: value, dateCreated: Date.now() });
  };

  const handleUserRegestration = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    if (!/\w+@\w+.(com|org|net)/.test(newUserData.email)) {
      alert("Invalid Email Address");
      return;
    }
    if (newUserData.password !== newUserData.confirmpassword) {
      alert("Password Doesn`t Match");
      return;
    }

    const timer = setTimeout(() => {
      alert("Successfully Account Created. With UserId:  " + newUserData.id);
      navigate("/login");
      setLoading(false);
      clearTimeout(timer);
    }, 3000);
  };
  return (
    <>
      <div className="head flex flex-col items-center gap-5">
        <div className="flex flex-col gap-3">
          <h1 className="text-white m-0 text-3xl">
            Start Your{" "}
            <span style={{ color: "var(--main-color)" }}>Journey</span>
          </h1>
          <p className="m-0 text-sm max-w-[300px] text-text!">
            Create an account to explore the world’s hidden gems and unique
            experiences.
          </p>
        </div>
      </div>
      <CustomForm handleSubmit={handleUserRegestration}>
        {/* Full Name */}
        <FormField
          labelText={"Full Name"}
          inputName={"fullName"}
          inputPlaceHolder={"Example One"}
          inputValue={newUserData.fullName}
          onChange={handleInputChange}
        >
          <User className={iconStyle} />
        </FormField>

        {/* Email Address */}
        <FormField
          labelText={"Email Address"}
          inputName={"email"}
          inputPlaceHolder={"abc@example.com"}
          inputValue={newUserData.email}
          onChange={handleInputChange}
        >
          <MailBadge className={iconStyle} />
        </FormField>

        {/* Password */}
        <FormField
          labelText={"Password"}
          inputName={"password"}
          inputPlaceHolder={"••••••••"}
          inputValue={newUserData.password}
          onChange={handleInputChange}
        >
          <Lock className={iconStyle} />
        </FormField>

        {/* Confirm Password */}
        <FormField
          labelText={"Confirm Password"}
          inputName={"confirmpassword"}
          inputPlaceHolder={"••••••••"}
          inputValue={newUserData.confirmpassword}
          onChange={handleInputChange}
        >
          <Shield className={iconStyle} />
        </FormField>

        {/*  */}

        <CustomButton
          variant="skyblue"
          styleTailwind="py-5! hover:bg-[#02b9cd]"
        >
          {loading ? "Signning Up..." : "Sign Up Now"}
        </CustomButton>
      </CustomForm>
      <LinkAccountExternally isRegister={true} />
    </>
  );
}
