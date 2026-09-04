import { useState } from "react";
import { ToastContext } from "./ToastContext";
import { CheckCircle2 } from "lucide-react";
import { XCircle } from "lucide-react";

export default function ToastProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [toast, setToast] = useState<{
    type: "success" | "failed";
    message: string;
  } | null>(null);

  const isSuccess = toast?.type === "success";

  const showSuccessToast = (message: string) => {
    setToast({
      type: "success",
      message: message || "Action completed successfully.",
    });
  };

  const showFailedToast = (message: string) => {
    setToast({
      type: "failed",
      message: message || "Something went wrong. Please try again.",
    });
  };

  const handleToastMessage = (message: string, type: "success" | "error") => {
    if (type === "success") {
      showSuccessToast(message);
      const timer = setTimeout(() => {
        setToast(null);
        clearTimeout(timer);
      }, 5000);
    } else {
      showFailedToast(message);
    }
  };

  return (
    <ToastContext.Provider value={{ handleToastMessage }}>
      {children}
      {toast && (
        <div
          className={`fixed bottom-5 left-5 z-[100] flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium shadow-lg ${
            toast?.type === "success"
              ? "border-green-500/20 bg-green-500/10 text-green-400"
              : "border-red-500/20 bg-red-500/10 text-red-400"
          }`}
        >
          {isSuccess ? <CheckCircle2 size={20} /> : <XCircle size={20} />}

          <span>{toast?.message}</span>
        </div>
      )}
    </ToastContext.Provider>
  );
}
