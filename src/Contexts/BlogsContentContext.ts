import { createContext } from "react";
import type { BlogCardData } from "../utilties/interfaces";

export const BlogsContentContext = createContext<{
  filter: string;
  filterdData: BlogCardData[];
  onFilterChange: (e: React.MouseEvent<HTMLLIElement>) => void;
} | null>(null);
