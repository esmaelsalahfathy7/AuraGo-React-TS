import { useContext } from "react";
import { ToastContext } from "../Contexts/ToastContext";

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("Failed");
  }
  return context;
};
