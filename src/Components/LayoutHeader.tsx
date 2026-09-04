import { Link, useLocation } from "react-router";
import CustomButton from "./CustomButton";
import useAuthData from "../hooks/useAuthData";
import Avatar from "./Avatar";

export default function LayoutHeader() {
  const pagesList = [
    { id: 0, pageNavigation: "/", title: "Home" },
    { id: 1, pageNavigation: "/destinations", title: "Destinations" },
    { id: 2, pageNavigation: "/tours", title: "Tours" },
    // { id: 3, pageNavigation: "/blogs", title: "Blogs" },
    { id: 4, pageNavigation: "/about", title: "About" },
    { id: 5, pageNavigation: "/contact", title: "Contact" },
  ];
  const { pathname } = useLocation();
  let active: string = "/";
  if (pathname !== "/") {
    const indexofLastCharacter = pathname.indexOf("/", 1);
    if (indexofLastCharacter === -1) {
      active = pathname;
    } else {
      active = pathname.slice(0, indexofLastCharacter);
    }
  }

  const { user } = useAuthData();

  return (
    <header className="layout__header border-b-1  border-[#4a2109] shadow-[0_0_10px_2px_#4a2109] backdrop-blur-xs fixed z-1050 w-full top-0 bg-[#0000003d] ">
      <div className="container mx-auto px-3 min-h-[78px] flex items-center justify-between relative">
        <div className="logo  text-2xl font-[600] text-white">AuraGo</div>
        <nav className="flex items-center">
          <ul className="hidden md:flex items-center">
            {pagesList.map((link) => {
              return (
                <li key={link.id}>
                  <Link
                    data-page={link.pageNavigation}
                    to={link.pageNavigation}
                    className={`${active === link.pageNavigation ? "text-main!" : "text-white hover:text-main"} py-4 px-3 duration-300  `}
                  >
                    {link.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        {user !== null ? (
          <Avatar />
        ) : (
          <CustomButton as="a" href="/login">
            LogIn
          </CustomButton>
        )}
      </div>
    </header>
  );
}
