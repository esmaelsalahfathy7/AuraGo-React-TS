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
      const data = new Promise<User>((resolve) => {
        resolve({
          id: 0,
          fullName: "Esmael Salah",
          email: "ismaelsalah5666@gmail.com",
          password: "123",
        });
      });
      return data;
    }
  } catch (error) {
    return null;
  }
}
