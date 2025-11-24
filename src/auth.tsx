import { createContext, useContext, useEffect, useMemo, useState } from "react";

type User = { email: string } | null;

type AuthCtx = {
  isAuthed: boolean;
  user: User;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
};

const ADMIN = { email: "library@cpp.edu", password: "notadmin123" };
const Ctx = createContext<AuthCtx | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User>(null);

  useEffect(() => {
    const raw = localStorage.getItem("library_admin_user");
    if (raw) {
      // Delay to next microtask
      Promise.resolve().then(() => setUser(JSON.parse(raw)));
    }
  }, []);

  const login: AuthCtx["login"] = async (email, password) => {
    await new Promise((r) => setTimeout(r, 200));
    if (email === ADMIN.email && password === ADMIN.password) {
      const u = { email };
      localStorage.setItem("library_admin_user", JSON.stringify(u));
      setUser(u);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem("library_admin_user");
    setUser(null);
  };

  const value = useMemo(
    () => ({ isAuthed: !!user, user, login, logout }),
    [user]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useAuth = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAuth must be used within AuthProvider");
  return v;
};
