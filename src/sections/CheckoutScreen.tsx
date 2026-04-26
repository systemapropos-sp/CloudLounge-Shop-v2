import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { ArrowLeft, Smartphone, Banknote, CheckCircle, ShoppingBag } from "lucide-react";

interface CheckoutScreenProps {
  onBack: () => void;
}

export default function CheckoutScreen({ onBack }: CheckoutScreenProps) {
  const { items, totalPrice, addOrder } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "transfer" | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  if (items.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-[#F5F5F7] px-6">
        <ShoppingBag className="w-12 h-12 text-[#C7C7CC] mb-3" />
        <p className="text-sm text-[#86868B]">Tu carrito esta vacio</p>
      </div>
    );
  }

  if (confirmed) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-[#F5F5F7] px-6">
        <div className="w-20 h-20 bg-[#34C759]/10 rounded-full flex items-center justify-center mb-5">
          <CheckCircle className="w-10 h-10 text-[#34C759]" />
        </div>
        <h2 className="text-xl font-bold text-[#1D1D1F] mb-1">Orden Confirmada!</h2>
        <p className="text-sm text-[#86868B] text-center mb-2">
          Pago: {paymentMethod === "cash" ? "Efectivo" : "Transferencia"}
        </p>
        <p className="text-lg text-[#34C759] font-bold">${totalPrice}</p>
        <button onClick={onBack} className="mt-6 px-6 py-2.5 bg-[#34C759] text-white rounded-xl text-sm font-semibold">
          Volver al inicio
        </button>
      </div>
    );
  }

  const handleConfirm = () => {
    if (!paymentMethod) return;
    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2, "0") + ":" + now.getMinutes().toString().padStart(2, "0");
    const order = {
      id: "ORD-" + Date.now().toString().slice(-4),
      items: [...items],
      total: totalPrice,
      paymentMethod,
      status: "pending" as const,
      date: "Hoy, " + timeStr,
      customerName: "Cliente",
    };
    addOrder(order);
    setConfirmed(true);
  };

  return (
    <div className="h-full flex flex-col bg-[#F5F5F7]">
      <div className="px-5 pt-5 pb-3 flex items-center gap-3">
        <button onClick={onBack} className="w-9 h-9 bg-white rounded-xl flex items-center justify-center shadow-sm">
          <ArrowLeft className="w-4 h-4 text-[#1D1D1F]" />
        </button>
        <h2 className="text-xl font-bold text-[#1D1D1F]">Checkout</h2>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-6 no-scrollbar">
        <div className="bg-white rounded-2xl p-4 shadow-sm ring-1 ring-black/[0.04] mb-4">
          <h3 className="text-[#1D1D1F] text-sm font-semibold mb-3">Resumen</h3>
          <div className="space-y-2">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between text-sm">
                <span className="text-[#1D1D1F]">{item.name} x{item.quantity}</span>
                <span className="text-[#86868B] font-medium">${item.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-[#E5E5EA] mt-3 pt-3 flex justify-between font-bold text-[#1D1D1F]">
            <span>Total</span>
            <span className="text-[#34C759]">${totalPrice}</span>
          </div>
        </div>

        <h3 className="text-[#1D1D1F] text-sm font-semibold mb-3">Metodo de pago</h3>
        <div className="space-y-2.5">
          <button
            onClick={() => setPaymentMethod("cash")}
            className={`w-full bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm transition-all ${
              paymentMethod === "cash" ? "ring-2 ring-[#34C759] shadow-md" : "ring-1 ring-black/[0.04]"
            }`}
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${paymentMethod === "cash" ? "bg-[#34C759]" : "bg-[#F5F5F7]"}`}>
              <Banknote className={`w-6 h-6 ${paymentMethod === "cash" ? "text-white" : "text-[#86868B]"}`} />
            </div>
            <div className="text-left flex-1">
              <h4 className="text-[#1D1D1F] font-semibold text-sm">Efectivo</h4>
              <p className="text-[#86868B] text-xs">Paga al recibir tu pedido</p>
            </div>
            {paymentMethod === "cash" && <CheckCircle className="w-5 h-5 text-[#34C759]" />}
          </button>

          <button
            onClick={() => setPaymentMethod("transfer")}
            className={`w-full bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm transition-all ${
              paymentMethod === "transfer" ? "ring-2 ring-[#34C759] shadow-md" : "ring-1 ring-black/[0.04]"
            }`}
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${paymentMethod === "transfer" ? "bg-[#34C759]" : "bg-[#F5F5F7]"}`}>
              <Smartphone className={`w-6 h-6 ${paymentMethod === "transfer" ? "text-white" : "text-[#86868B]"}`} />
            </div>
            <div className="text-left flex-1">
              <h4 className="text-[#1D1D1F] font-semibold text-sm">Transferencia</h4>
              <p className="text-[#86868B] text-xs">Transferencia bancaria o P2P</p>
            </div>
            {paymentMethod === "transfer" && <CheckCircle className="w-5 h-5 text-[#34C759]" />}
          </button>
        </div>

        <button
          onClick={handleConfirm}
          disabled={!paymentMethod}
          className={`w-full h-12 rounded-xl text-sm font-bold mt-6 transition-all ${
            paymentMethod
              ? "bg-[#34C759] text-white shadow-lg shadow-[#34C759]/20"
              : "bg-[#F5F5F7] text-[#C7C7CC] cursor-not-allowed"
          }`}
        >
          Confirmar Orden
        </button>
      </div>
    </div>
  );
}
