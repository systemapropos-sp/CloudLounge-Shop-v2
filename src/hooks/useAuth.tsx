import { createContext, useContext, useState, type ReactNode } from "react";

type UserRole = "client" | "vendor";

interface AuthContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  isVendor: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<UserRole>("client");

  return (
    <AuthContext.Provider value={{ role, setRole, isVendor: role === "vendor" }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
