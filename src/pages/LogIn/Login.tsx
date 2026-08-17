import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Key, Lock, MailBadge } from "lucide-react";
import FormField from "../../Components/Auth/FormField";
import CustomForm from "../../Components/Auth/CustomForm";
import LinkAccountExternally from "../../Components/Auth/LinkAccountExternally";
import CustomAuthHead from "../../Components/Auth/CustomAuthHead";
import CustomButton from "../../Components/CustomButton";
import type { User } from "../../utilties/interfaces";
import useAuthData from "../../hooks/useAuthData";

export default function Login() {
  const iconStyle = ` group-focus-within:text-secondary absolute top-[50%] left-[15px] text-text translate-y-[-50%] duration-200`;
  const navigate = useNavigate();
  const { userChange } = useAuthData();
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState<User>({
    id: 0,
    fullName: "",
    email: "",
    password: "",
  });

  const handleInputChange = (value: string, name: string) => {
    setUserData({ ...userData, [name]: value });
  };

  const handleLogIn = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    if (!/\w+@\w+.(com|org|net)/.test(userData.email)) {
      alert("Invalid Email Address");
      return;
    }
    if (userData.email === "" || userData.password === "") {
      alert("Incompleted Data");
      return;
    }
    const timer = setTimeout(() => {
      localStorage.setItem(
        "user",
        JSON.stringify({ ...userData, fullName: "Esmael Salah" }),
      );
      userChange({ ...userData, fullName: "Esmael Salah" });
      setLoading(false);
      navigate("/");
      clearTimeout(timer);
    }, 3000);
  };
  return (
    <>
      <CustomAuthHead
        headTitle="Welcome Back"
        headDescription="Access your AuraGo travel dashboard"
      >
        <Key className=" w-30 h-30 text-secondary drop-shadow-[0px_0px_10px_#00f2ff]" />
      </CustomAuthHead>

      <CustomForm handleSubmit={handleLogIn}>
        {/* Email Address */}
        <FormField
          labelText={"Email Address"}
          inputName={"email"}
          inputPlaceHolder={"abc@example.com"}
          inputValue={userData.email}
          onChange={handleInputChange}
        >
          <MailBadge className={iconStyle} />
        </FormField>

        {/* Password */}
        <FormField
          labelText={"Password"}
          inputName={"password"}
          inputPlaceHolder={"••••••••"}
          inputValue={userData.password}
          onChange={handleInputChange}
        >
          <Lock className={iconStyle} />
        </FormField>

        <Link
          className="text-secondary duration-300 hover:underline!"
          to="/forgetPassword"
        >
          Forget Account?
        </Link>

        <label className="flex gap-2 text-text text-white tracking-widest text-start">
          <input type="checkbox" name="remember" />
          Remember Me?
        </label>

        <CustomButton
          variant="skyblue"
          styleTailwind="py-5! hover:bg-[#02b9cd]"
        >
          {loading ? "Logging In..." : "Initialize Login"}
        </CustomButton>
      </CustomForm>
      <LinkAccountExternally isRegister={false} />
    </>
  );
}
