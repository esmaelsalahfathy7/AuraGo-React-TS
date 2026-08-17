import { useContext } from "react";
import { ToursContext } from "../Contexts/ToursContext";

export const useToursData = () => {
  const context = useContext(ToursContext);
  if (!context) {
    throw new Error("Failed to Fetch Tours Data");
  }
  return context;
};
