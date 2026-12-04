import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { account, ID } from "../lib/appwrite";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      setUser(await account.get());
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

 const login = useCallback(async (email, password) => {
    await account.createEmailPasswordSession(
      email,
      password
    );

    const currentUser = await account.get();

    setUser(currentUser);

    return currentUser;
  }, []);

  // REGISTER (No automatic login)
  const register = useCallback(
    async (name, email, password) => {
      const newUser = await account.create(
        ID.unique(),
        email,
        password,
        name
      );

      // Do not create a session here.
      // User must log in manually.

      return newUser;
    },
    []
  );

  const logout = useCallback(async () => {
    try {
      await account.deleteSession("current");
    } catch {}
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, loading, login, register, logout }),
    [user, loading, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
