import { createContext } from "react";
import { type User } from "../utilties/interfaces";
export const AuthenticationContext = createContext(
  {} as {
    user: User | null;
    loading: boolean;
    userChange: (newUser: User | null) => void;
  },
);
