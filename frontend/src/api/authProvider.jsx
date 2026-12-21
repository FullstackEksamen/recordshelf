import { useState } from "react";
import { login, logout } from "./auth.js";
import { useCallback } from "react";
import { getMeFromToken, setAccessToken, refresh } from "./fetch.js";
import authContext from "./authContext.js";
import { useEffect } from "react";

export function AuthProvider({ children }) {
  const [status, setStatus] = useState("loading"); // "loading", "guest", "authenticated"
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    refresh()
      .then(() => getMeFromToken())
      .then((user) => {
        setUser(user);
        setStatus("authenticated");
      })
      .catch(() => {
        setAccessToken(null);
        setStatus("guest");
      });
  }, []);

  const signIn = useCallback(async (username, password) => {
    try {
      const res = await login(username, password);
      const user = await getMeFromToken();
      setUser(user);
      setStatus("authenticated");
    } catch (err) {
      setAccessToken(null);
      throw err;
    }
  });

  const signOut = useCallback(async () => {
    await logout();
    setUser(null);
    setStatus("guest");
  });

  const value = { user, isAuthenticated: user !== null, status, error, signIn, signOut };
  return <authContext.Provider value={value}>{children}</authContext.Provider>;
}
