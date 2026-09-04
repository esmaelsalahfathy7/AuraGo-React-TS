import { Route, Routes } from "react-router";
import PublicRoutes from "./PublicRoutes";
import Protectedroutes from "./Protectedroutes";
import LogIn from "../pages/LogIn/Login";
import Register from "../pages/Register/Register";
import ResetPassword from "../pages/ResetPassword/ResetPassword";
import ForgetPassowrd from "../pages/ForgetPassword/ForgetPassword";
import Home from "../pages/Home/Home";
import Destinations from "../pages/Destinations/Destinations";
import Tours from "../pages/Tours/Tours";
// import Blogs from "../pages/Blogs/Blogs";
import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";
import DestinationsProvider from "../Contexts/DestinationsProvider";
import DestinationCardDetails from "../pages/Destinations/Components/DestinationCardDetails";
import TourCardDetails from "../pages/Tours/Components/tourcarddetails/TourCardDetails";
import ToursProvider from "../Contexts/ToursProvider";

export default function AppRoutes() {
  return (
    <>
      <Routes>
        <Route element={<PublicRoutes />}>
          <Route path="/login" element={<LogIn />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgetPassword" element={<ForgetPassowrd />} />
          <Route path="/ressetPassword" element={<ResetPassword />} />
        </Route>
        <Route element={<Protectedroutes />}>
          <Route path="/" element={<Home />} />
          <Route element={<DestinationsProvider />}>
            <Route path="destinations" element={<Destinations />} />
            <Route
              path="destinations/:id"
              element={<DestinationCardDetails />}
            />
          </Route>
          <Route element={<ToursProvider />}>
            <Route path="tours" element={<Tours />} />
            <Route path="tours/:id" element={<TourCardDetails />} />
          </Route>
          {/* <Route path="blogs" element={<Blogs />} /> */}
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </>
  );
}
