import { FaGoogle, FaFacebook } from "react-icons/fa6";
import { Link } from "react-router";
import CustomButton from "../CustomButton";

export default function LinkAccountExternally({
  isRegister,
}: {
  isRegister: boolean;
}) {
  return (
    <>
      <div className="has-account">
        <div className="text-white flex items-center gap-2">
          <span className="flex-1 bg-[#4c506d85] h-[1px]"></span>
          <p className="uppercase my-2">Or Continue With</p>
          <span className="flex-1 bg-[#4c506d85] h-[1px]"></span>
        </div>
        <div className="links mt-3 flex gap-2">
          <CustomButton
            as="a"
            href="https://accounts.google.com"
            styleTailwind="hover:bg-[#1e293b]! py-5! px-4! flex-1! border-1! border-[#334155]! bg-[#1e293b80]! shadow-none! gap-1"
          >
            <FaGoogle className="google duration-300 text-[#ea4335]" />
            Google
          </CustomButton>

          <CustomButton
            as="a"
            href="https://www.facebook.com"
            styleTailwind="hover:bg-[#1e293b]! py-5! px-4! flex-1! border-1! border-[#334155]! bg-[#1e293b80]! shadow-none! gap-1"
          >
            <FaFacebook className="facebook duration-300 text-[#1877f2]" />
            FaceBook
          </CustomButton>
        </div>
      </div>
      <div className="switch text-text text-sm">
        {isRegister ? "Already have an account?" : "Don`t Have An Account?"}

        <Link
          to={isRegister ? "/login" : "/register"}
          className="text-sm text-secondary  ms-2 duration-300 uppercase hover:underline!"
        >
          {" "}
          {isRegister ? "Log In" : "Join Network"}
        </Link>
      </div>
    </>
  );
}
