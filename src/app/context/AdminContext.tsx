import { createContext, useContext, useState, ReactNode } from "react";

export type AdminRole = "super_admin" | "content_manager" | "welfare_manager";

interface AdminContextType {
  isAdmin: boolean;
  role: AdminRole | null;
  login: (password: string) => boolean;
  logout: () => void;
}

const AdminContext = createContext<AdminContextType>({
  isAdmin: false,
  role: null,
  login: () => false,
  logout: () => {},
});

export function AdminProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<AdminRole | null>(() => {
    const saved = sessionStorage.getItem("araian_admin_role");
    return saved ? (saved as AdminRole) : null;
  });
  const isAdmin = !!role;

  const login = (password: string) => {
    if (password === "araian2026") {
      setRole("super_admin");
      sessionStorage.setItem("araian_admin_role", "super_admin");
      return true;
    } else if (password === "content2026") {
      setRole("content_manager");
      sessionStorage.setItem("araian_admin_role", "content_manager");
      return true;
    } else if (password === "welfare2026") {
      setRole("welfare_manager");
      sessionStorage.setItem("araian_admin_role", "welfare_manager");
      return true;
    }
    return false;
  };

  const logout = () => {
    setRole(null);
    sessionStorage.removeItem("araian_admin_role");
  };

  return <AdminContext.Provider value={{ isAdmin, role, login, logout }}>{children}</AdminContext.Provider>;
}

export const useAdmin = () => useContext(AdminContext);
