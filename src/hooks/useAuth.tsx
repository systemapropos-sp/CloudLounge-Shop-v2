import { createContext, useContext, useState, type ReactNode } from "react";

type UserRole = "client" | "vendor";

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  avatar: string;
  notes: string;
  ordersCount: number;
}

interface AuthContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  customers: Customer[];
  addCustomer: (c: Customer) => void;
  updateCustomer: (id: string, c: Partial<Customer>) => void;
  removeCustomer: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<UserRole>("client");
  const [customers, setCustomers] = useState<Customer[]>([
    {
      id: "c1",
      name: "Carlos Mendez",
      phone: "+1 809 555 1234",
      email: "carlos@email.com",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=carlos",
      notes: "Cliente frecuente, prefiere líquidos de menta",
      ordersCount: 8,
    },
    {
      id: "c2",
      name: "Ana Rodriguez",
      phone: "+1 809 555 5678",
      email: "ana@email.com",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ana",
      notes: "Le gustan los sabores frutales",
      ordersCount: 5,
    },
    {
      id: "c3",
      name: "Luis Peralta",
      phone: "+1 809 555 9012",
      email: "luis@email.com",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=luis",
      notes: "Compra coils cada mes",
      ordersCount: 12,
    },
  ]);

  const addCustomer = (c: Customer) => setCustomers((prev) => [...prev, c]);
  const updateCustomer = (id: string, data: Partial<Customer>) =>
    setCustomers((prev) => prev.map((c) => (c.id === id ? { ...c, ...data } : c)));
  const removeCustomer = (id: string) => setCustomers((prev) => prev.filter((c) => c.id !== id));

  return (
    <AuthContext.Provider value={{ role, setRole, customers, addCustomer, updateCustomer, removeCustomer }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
