import type { User } from "../utilties/interfaces";

export default async function getUserData(): Promise<User | null> {
  try {
    const response = await fetch("");
    if (!response.ok) {
      return null;
    }
    const userData = localStorage.getItem("user");
    if (userData) {
      const data = new Promise<User>((resolve) => {
        resolve(JSON.parse(userData));
      });
      return data;
    } else {
      const data = new Promise<User | null>((resolve) => {
        resolve(null);
      });
      return data;
    }
  } catch (error) {
    return null;
  }
}
