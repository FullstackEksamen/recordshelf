import { useContext } from "react";
import authContext from "../api/authContext";

export function useAuth() {
  const ctx = useContext(authContext);
  if (!ctx) throw new Error("useAuth must be inside <AuthProvider>");
  return ctx;
}
