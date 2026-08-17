import { useContext } from "react";
import { AuthenticationContext } from "../Contexts/AuthenticationContext";

export default function useAuthData() {
  const userData = useContext(AuthenticationContext);
  if (!userData) {
    throw new Error("Didn`t Get The Data");
  }
  return userData;
}
