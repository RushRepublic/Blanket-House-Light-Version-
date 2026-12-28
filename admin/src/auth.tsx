import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { AdminUser } from "../../backend/shared";
import { api } from "./api";

type AuthState = {
  admin: AdminUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const Ctx = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<{ admin: AdminUser }>("/me")
      .then((r) => setAdmin(r.admin))
      .catch(() => setAdmin(null))
      .finally(() => setLoading(false));
    // Any request that comes back "please log in" (for example, the session ran out) returns to the login screen.
    const out = () => setAdmin(null);
    window.addEventListener("admin:signed-out", out);
    return () => window.removeEventListener("admin:signed-out", out);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const r = await api<{ admin: AdminUser }>("/login", { method: "POST", body: { email, password } });
    setAdmin(r.admin);
  }, []);
  const logout = useCallback(async () => {
    await api("/logout", { method: "POST", body: {} }).catch(() => {});
    setAdmin(null);
  }, []);

  const value = useMemo(() => ({ admin, loading, login, logout }), [admin, loading, login, logout]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAuth must be used inside AuthProvider");
  return v;
}
