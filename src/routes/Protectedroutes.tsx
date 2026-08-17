import { Outlet } from "react-router";
import LayoutHeader from "../Components/LayoutHeader";
import LayoutFooter from "../Components/LayoutFooter";

export default function Protectedroutes() {
  // const { user } = useAuthData();
  // if (!user) {
  //   return <Navigate to={"/login"} replace />;
  // }
  return (
    <>
      <LayoutHeader />
      <Outlet />
      <LayoutFooter />
    </>
  );
}
