import { useState, useRef, useCallback, useEffect } from "react";
import { login, logout, register } from "./auth.js";
import { getMeFromToken, setAccessToken, refresh } from "./fetch.js";
import authContext from "./authContext.js";

export function AuthProvider({ children }) {
  const [status, setStatus] = useState("loading"); // "loading", "guest", "authenticated"
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const signedInRef = useRef(false);

  useEffect(() => {
    refresh()
      .then(() => getMeFromToken())
      .then((user) => {
        if (signedInRef.current) return;
        setUser(user);
        setStatus("authenticated");
      })
      .catch(() => {
        if (signedInRef.current) return;
        setAccessToken(null);
        setStatus("guest");
      });
  }, []);

  const signIn = useCallback(async (username, password) => {
    signedInRef.current = true;
    try {
      await login(username, password);
    } catch (err) {
      signedInRef.current = false;
      setStatus((s) => (s === "loading" ? "guest" : s));
      throw err;
    }
    try {
      const user = await getMeFromToken();
      setUser(user);
      setStatus("authenticated");
    } catch (err) {
      signedInRef.current = false;
      setUser(null);
      setStatus("guest");
      setAccessToken(null);
      throw err;
    }
  }, []);

  const signOut = useCallback(async () => {
    try {
      await logout();
    } finally {
      signedInRef.current = false;
      setUser(null);
      setStatus("guest");
    }
  }, []);

  const signUp = useCallback(async (username, password, display_name) => {
    signedInRef.current = true;
    try {
      const { user } = await register(username, password, display_name);
      setUser(user);
      setStatus("authenticated");
    } catch (err) {
      signedInRef.current = false;
      setStatus((s) => (s === "loading" ? "guest" : s));
      setAccessToken(null);
      throw err;
    }
  }, []);

  const value = { user, isAuthenticated: user !== null, status, error, signIn, signOut, signUp };
  return <authContext.Provider value={value}>{children}</authContext.Provider>;
}
