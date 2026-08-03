import { createContext, ReactNode, useEffect, useState } from "react";
import { account, id } from "../lib/appwrite";
import { Models } from "react-native-appwrite";
interface UserContextType {
  user: Models.User<Models.Preferences> | null;
  login: (data: { email: string; password: string }) => Promise<{
    success: boolean;
    user: { email: string } | null;
    error: string;
  }>;
  logout: () => Promise<void>;
  register: (data: {
    email: string;
    password: string;
    name: string;
  }) => Promise<{
    success: boolean;
    user: { email: string; name: string } | null;
    error: string;
  }>;
  authChecked: boolean;
}

export const UserContext = createContext<UserContextType | null>(null);

export default function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<any | null>(null);
  const [authChecked, setAuthChecked] = useState<boolean>(false);

  async function login(data: { email: string; password: string }) {
    const { email, password } = data;
    try {
      // Replace this with your actual database/auth login code
      // account.createEmailPasswordSession signature is deprecated in some SDK versions
      // @ts-ignore
      await account.createEmailPasswordSession(email, password);
      const userData = await account.get();
      setUser(userData);
      return {
        success: true,
        user: { email },
        error: "",
      };
    } catch (err: any) {
      return {
        success: false,
        user: null,
        error: `${err}`,
      };
    }
  }

  async function register(data: {
    email: string;
    password: string;
    name: string;
  }) {
    const { email, password, name } = data;

    try {
      // account.create signature may be deprecated in some SDK versions
      // @ts-ignore
      await account.create(id.unique(), email, password, name);
      await login({ email, password });
      return {
        success: true,
        user: { email, name },
        error: "",
      };
    } catch (err) {
      console.error("something happened while registering", err);
      return {
        success: false,
        user: null,
        error: `${err}`,
      };
    }
  }

  async function logout() {
    try {
      await account.deleteSession({
        sessionId: "current",
      });
      setUser(null);
    } catch (error) {
      if (error instanceof Error) {
        throw new Error("Failed to Logout: " + error.message);
      }
      throw new Error("Failed to Logout");
    }
  }

  async function getInitialUserValue() {
    try {
      const response = await account.get();
      setUser(response);
    } catch (error) {
      setUser(null);
    } finally {
      setAuthChecked(true);
    }
  }

  useEffect(() => {
    getInitialUserValue();
  }, []);

  const values = { user, login, logout, register, authChecked };
  return <UserContext.Provider value={values}>{children}</UserContext.Provider>;
}
