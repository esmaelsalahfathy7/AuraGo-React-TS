import React from "react";

export default function CustomForm({
  handleSubmit,
  children,
}: {
  handleSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
  children: React.ReactNode;
}) {
  return (
    <form onSubmit={handleSubmit} className="flex flex-col  gap-5">
      {children}
    </form>
  );
}
