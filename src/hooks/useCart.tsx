import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { Product } from "@/types/menu";

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  paymentMethod: "cash" | "transfer";
  status: "pending" | "completed" | "cancelled";
  date: string;
  customerName?: string;
}

interface CartContextType {
  items: CartItem[];
  orders: Order[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  addOrder: (order: Order) => void;
  completeOrder: (orderId: string) => void;
  cancelOrder: (orderId: string) => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([
    {
      id: "ORD-001",
      items: [
        { ...{ id: "pod-aer", name: "Pod AER Mint Ice", price: 320, image: "/products/vape-pod.jpg", category: "vapes", stock: 45, description: "Vape desechable 2500 puffs" }, quantity: 2 },
        { ...{ id: "e-liquid-berry", name: "Berry Bliss 60ml", price: 260, image: "/products/e-liquid.jpg", category: "liquidos", stock: 38, description: "E-Liquid sabor berries" }, quantity: 1 },
      ],
      total: 900,
      paymentMethod: "cash",
      status: "pending",
      date: "Hoy, 14:30",
      customerName: "Carlos M.",
    },
    {
      id: "ORD-002",
      items: [
        { ...{ id: "mod-pro", name: "Box Mod Pro 100W", price: 1100, image: "/products/vape-mod.jpg", category: "vapes", stock: 18, description: "Mod 100W, pantalla OLED" }, quantity: 1 },
      ],
      total: 1100,
      paymentMethod: "transfer",
      status: "completed",
      date: "Ayer, 18:45",
      customerName: "Ana R.",
    },
    {
      id: "ORD-003",
      items: [
        { ...{ id: "shisha-mix", name: "Al Fakher Surtido", price: 420, image: "/products/shisha.jpg", category: "hookah", stock: 22, description: "Tabaco shisha, 4 sabores" }, quantity: 1 },
        { ...{ id: "charcoal", name: "Carbón Coco 1kg", price: 300, image: "/products/charcoal.jpg", category: "hookah", stock: 35, description: "Carbón natural de coco" }, quantity: 2 },
      ],
      total: 1020,
      paymentMethod: "cash",
      status: "completed",
      date: "23 Abr, 20:15",
      customerName: "Luis P.",
    },
  ]);

  const addItem = useCallback((product: Product) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.id !== productId));
      return;
    }
    setItems((prev) => prev.map((item) => item.id === productId ? { ...item, quantity } : item));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const addOrder = useCallback((order: Order) => {
    setOrders((prev) => [order, ...prev]);
    setItems([]);
  }, []);

  const completeOrder = useCallback((orderId: string) => {
    setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, status: "completed" } : o));
  }, []);

  const cancelOrder = useCallback((orderId: string) => {
    setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, status: "cancelled" } : o));
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, orders, addItem, removeItem, updateQuantity, clearCart, addOrder, completeOrder, cancelOrder, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}
