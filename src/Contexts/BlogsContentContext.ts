import { createContext } from "react";
import type { BlogCardData } from "../utilties/interfaces";

export const BlogsContentContext = createContext<{
  loading: boolean;
  filter: string;
  filterdData: BlogCardData[];
  onFilterChange: (e: React.MouseEvent<HTMLLIElement>) => void;
} | null>(null);
