import { createContext } from "react";

export const ToastContext = createContext<{
  handleToastMessage: (message: string, type: "success" | "error") => void;
} | null>(null);
