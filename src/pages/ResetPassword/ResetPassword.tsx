import React, { useState } from "react";
import { useNavigate } from "react-router";
import FormField from "../../Components/Auth/FormField";
import { Shield } from "lucide-react";
import CustomForm from "../../Components/Auth/CustomForm";
import CustomAuthHead from "../../Components/Auth/CustomAuthHead";
import BackToLogIn from "../../Components/Auth/BackToLogIn";
import CustomButton from "../../Components/CustomButton";

export default function ResetPassword() {
  const iconStyle = ` group-focus-within:text-secondary absolute top-[50%] left-[15px] text-text translate-y-[-50%] duration-200`;
  const [loading, setLoading] = useState(false);

  const [newPassword, setPassword] = useState({
    password: "",
    confirmpassword: "",
  });

  const handleChange = (newValue: string, name: string) => {
    setPassword({ ...newPassword, [name]: newValue });
  };

  const navigate = useNavigate();
  const handleNewPasswordSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (newPassword.password !== newPassword.confirmpassword) {
      alert("Password Doesn`t Match");
      return;
    }

    const timer = setTimeout(() => {
      setLoading(false);
      navigate("/login");
      clearTimeout(timer);
    }, 3000);
  };
  return (
    <>
      <CustomAuthHead
        headTitle="Secure Your Journey"
        headDescription="Create a strong password to continue your exploration with AuraGo."
      ></CustomAuthHead>

      <CustomForm handleSubmit={handleNewPasswordSubmit}>
        {/* Password */}
        <FormField
          labelText={"Password"}
          inputName={"password"}
          onChange={handleChange}
          inputValue={newPassword.password}
          inputPlaceHolder={"••••••••"}
        >
          <Shield className={iconStyle} />
        </FormField>
        {/* Confirm Password */}
        <FormField
          labelText={"Confirm Password"}
          inputName={"confirmpassword"}
          inputPlaceHolder={"••••••••"}
          onChange={handleChange}
          inputValue={newPassword.confirmpassword}
        >
          <Shield className={iconStyle} />
        </FormField>

        <CustomButton
          variant="skyblue"
          styleTailwind="py-5! hover:bg-[#02b9cd]"
        >
          {loading ? "Changing..." : "Change Password"}
        </CustomButton>
      </CustomForm>
      <BackToLogIn />
    </>
  );
}
