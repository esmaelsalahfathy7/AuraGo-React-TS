import { useState } from "react";
import useAuthData from "../hooks/useAuthData";

export default function Avatar() {
  const listStyle = `text-white text-sm px-3 py-4 hover:text-main hover:ps-4 duration-300`;
  const [showMenu, setShowMenu] = useState(false);
  const [loading, setLoading] = useState(false);
  const { user, userChange } = useAuthData();

  const handleLogOut = () => {
    setLoading(true);
    const timer = setTimeout(() => {
      localStorage.removeItem("user");
      userChange(null);
      setLoading(false);
      clearTimeout(timer);
    }, 3000);
  };
  return (
    <>
      <div
        className="avatar rounded-full text-3xl bg-[#522301ad] w-[50px] h-[50px] flex items-center justify-center cursor-pointer relatice z-12341"
        onClick={(e: React.MouseEvent<HTMLDivElement>) => {
          if (e.currentTarget.parentElement) {
            setShowMenu(!showMenu);
          }
        }}
      >
        {user?.fullName[0]?.toUpperCase() || "U"}
        <ul
          className="user-options hidden md:flex flex-col absolute bg-[#23170f] top-[100%] right-0 w-[150px] duration-300 rounded-lg"
          style={{ display: showMenu ? "flex" : "none" }}
          onClick={(e: React.MouseEvent<HTMLUListElement>) => {
            e.stopPropagation();
          }}
        >
          <li className={listStyle}>Profile</li>
          <li className={listStyle}>Settings</li>
          <hr />
          <li
            className={`${listStyle} ${loading ? "text-main" : ""}`}
            onClick={handleLogOut}
          >
            {loading ? "Logging Out..." : "Log Out"}
          </li>
        </ul>
      </div>
    </>
  );
}
