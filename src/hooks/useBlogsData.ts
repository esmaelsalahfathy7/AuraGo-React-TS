import { useContext } from "react";
import { BlogsContentContext } from "../Contexts/BlogsContentContext";

export const useBlogsData = () => {
  const context = useContext(BlogsContentContext);
  if (!context) {
    throw new Error("Failed");
  }
  return context;
};
