import { useContext } from "react";
import { DestinationsContext } from "../Contexts/DestinationsContext";

export const useDestinationsData = () => {
  const context = useContext(DestinationsContext);
  if (!context) {
    throw new Error("Failed");
  }
  return context;
};
