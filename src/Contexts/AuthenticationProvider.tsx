import React, { useEffect, useState } from "react";
import { AuthenticationContext } from "./AuthenticationContext";
import type { User } from "../utilties/interfaces";
import getUserData from "../api/getUserData";
import Loader from "../Components/Loader";

export default function AuthenticationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [userData, setUserData] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  // const [error, setError] = useState(null);
  const handleUserDataChange = (newUser: User | null): void => {
    setUserData(newUser);
  };

  useEffect(() => {
    async function fetchingData() {
      try {
        const data = await getUserData();
        setUserData(data);
        setTimeout(() => {
          setLoading(false);
        }, 3000);
      } finally {
        // setLoading(false);
      }
    }

    fetchingData();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <AuthenticationContext.Provider
      value={{
        user: userData,
        loading: loading,
        userChange: handleUserDataChange,
      }}
    >
      {children}
    </AuthenticationContext.Provider>
  );
}
