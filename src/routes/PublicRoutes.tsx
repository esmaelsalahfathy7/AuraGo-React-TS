import { Outlet } from "react-router";

import AuthHeader from "../Components/Auth/AuthHeader";
import AuthFooter from "../Components/Auth/AuthFooter";
import LightShadow from "../Components/LightShadow";

export default function PublicRoutes() {
  // const { user } = useAuthData();
  // if (user) {
  //   return <Navigate to={"/"} replace />;
  // }
  return (
    <>
      <div className="account__layout bg-[#0a0f14] min-h-screen flex justify-between flex-col">
        <AuthHeader />
        <main className="form-content py-[120px] flex flex-col gap-[30px] justify-center flex-1 ">
          <LightShadow customStyle="bg-[#022a51] top-[50%] blur-[140px]! left-0 translateY-[-50%]" />
          <LightShadow customStyle="bg-[#022a51] top-[50%] blur-[140px]! right-0 translateY-[-50%]" />
          <div className="container px-3 mx-auto p-[40px]! rounded-[10px] max-w-[550px] text-center bg-[#0e151c] border-1 border-[#ffffff1a] flex flex-col gap-[20px]">
            <Outlet />
          </div>
        </main>
        <AuthFooter />
      </div>
    </>
  );
}
