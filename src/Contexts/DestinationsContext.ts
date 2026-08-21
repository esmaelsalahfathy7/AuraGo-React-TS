import { createContext } from "react";
import type { DestinationCardData } from "../utilties/interfaces";

export const DestinationsContext = createContext<{
  loading: boolean;
  filter: string;
  filterdData: DestinationCardData[];
  onChangeFilter: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onCardChange: (updatedCard: DestinationCardData) => void;
} | null>(null);
