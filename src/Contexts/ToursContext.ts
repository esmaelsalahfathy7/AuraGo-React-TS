import { createContext } from "react";
import type { TourCardData } from "../utilties/interfaces";

export const ToursContext = createContext<{
  loading: boolean;
  filter: string;
  filteredData: TourCardData[];
  onChangeFilter: (e: React.MouseEvent<HTMLButtonElement>) => void;
} | null>(null);
