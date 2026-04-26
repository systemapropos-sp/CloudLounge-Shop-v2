import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { DollarSign, ShoppingCart, Package, ArrowUpRight, ArrowDownRight, User, CheckCircle, XCircle, Banknote, Smartphone, QrCode } from "lucide-react";

export default function VendorScreen({ onOpenQr }: { onOpenQr: () => void }) {
  const { setRole } = useAuth();
  const { orders, completeOrder, cancelOrder } = useCart();

  const pendingOrders = orders.filter((o) => o.status === "pending");
  const completedOrders = orders.filter((o) => o.status === "completed");
  const todayRevenue = completedOrders
    .filter((o) => o.date.startsWith("Hoy"))
    .reduce((sum, o) => sum + o.total, 0);
  const weekRevenue = completedOrders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="h-full overflow-y-auto no-scrollbar bg-[#F5F5F7]">
      <div className="px-5 pt-5 pb-28 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[#1D1D1F] text-2xl font-bold" style={{ fontFamily: 'DM Sans, sans-serif' }}>Panel Vendedor</h2>
            <p className="text-[#86868B] text-xs mt-0.5">Gestión de ventas</p>
          </div>
          <button onClick={() => setRole("client")} className="px-4 py-2 bg-[#34C759]/10 text-[#34C759] text-xs font-semibold rounded-full border border-[#34C759]/30 hover:bg-[#34C759]/20 transition-colors flex items-center gap-1.5">
            <User className="w-3.5 h-3.5" /> Modo Cliente
          </button>
        </div>

        {/* Quick Actions */}
        <button onClick={onOpenQr} className="w-full bg-white rounded-2xl p-4 flex items-center gap-3 shadow-sm ring-1 ring-black/[0.04] hover:shadow-md transition-shadow">
          <div className="w-10 h-10 bg-[#34C759]/10 rounded-xl flex items-center justify-center">
            <QrCode className="w-5 h-5 text-[#34C759]" />
          </div>
          <div className="text-left flex-1">
            <h4 className="text-[#1D1D1F] text-sm font-semibold">Compartir QR</h4>
            <p className="text-[#86868B] text-xs">Muestra el QR para que clientes escaneen</p>
          </div>
        </button>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-2xl p-4 shadow-sm ring-1 ring-black/[0.04]">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-[#34C759]/10 rounded-lg flex items-center justify-center">
                <DollarSign className="w-4 h-4 text-[#34C759]" />
              </div>
              <span className="text-[#86868B] text-xs">Hoy</span>
            </div>
            <span className="text-[#1D1D1F] text-xl font-bold" style={{ fontFamily: 'DM Sans, sans-serif' }}>${todayRevenue}</span>
            <div className="flex items-center gap-0.5 mt-1">
              <ArrowUpRight className="w-3 h-3 text-[#34C759]" />
              <span className="text-[#34C759] text-[10px] font-medium">+{completedOrders.length} ventas</span>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm ring-1 ring-black/[0.04]">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-orange-500/10 rounded-lg flex items-center justify-center">
                <ShoppingCart className="w-4 h-4 text-orange-500" />
              </div>
              <span className="text-[#86868B] text-xs">Pendientes</span>
            </div>
            <span className="text-[#1D1D1F] text-xl font-bold" style={{ fontFamily: 'DM Sans, sans-serif' }}>{pendingOrders.length}</span>
            <div className="flex items-center gap-0.5 mt-1">
              <ArrowDownRight className="w-3 h-3 text-orange-500" />
              <span className="text-orange-500 text-[10px] font-medium">Por entregar</span>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm ring-1 ring-black/[0.04]">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-[#34C759]/10 rounded-lg flex items-center justify-center">
                <DollarSign className="w-4 h-4 text-[#34C759]" />
              </div>
              <span className="text-[#86868B] text-xs">Esta semana</span>
            </div>
            <span className="text-[#1D1D1F] text-xl font-bold" style={{ fontFamily: 'DM Sans, sans-serif' }}>${weekRevenue}</span>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm ring-1 ring-black/[0.04]">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center">
                <Package className="w-4 h-4 text-blue-500" />
              </div>
              <span className="text-[#86868B] text-xs">Productos</span>
            </div>
            <span className="text-[#1D1D1F] text-xl font-bold" style={{ fontFamily: 'DM Sans, sans-serif' }}>9</span>
          </div>
        </div>

        {/* Pending Orders */}
        <div>
          <h3 className="text-[#1D1D1F] text-base font-bold mb-3 flex items-center gap-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            Órdenes Pendientes
            {pendingOrders.length > 0 && (
              <span className="text-[10px] bg-orange-500/10 text-orange-500 px-2 py-0.5 rounded-full">{pendingOrders.length}</span>
            )}
          </h3>
          {pendingOrders.length === 0 ? (
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm ring-1 ring-black/[0.04]">
              <CheckCircle className="w-8 h-8 text-[#34C759] mx-auto mb-2" />
              <p className="text-[#86868B] text-sm">Sin órdenes pendientes</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {pendingOrders.map((order) => (
                <div key={order.id} className="bg-white rounded-2xl p-4 shadow-sm ring-1 ring-black/[0.04]">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[#1D1D1F] text-sm font-bold">{order.id}</span>
                      <span className="text-[#86868B] text-[10px]">{order.date}</span>
                    </div>
                    <span className="text-orange-500 text-[10px] font-semibold bg-orange-500/10 px-2 py-0.5 rounded-full">Pendiente</span>
                  </div>
                  <div className="space-y-1 mb-3">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center justify-between text-xs">
                        <span className="text-[#1D1D1F]">{item.name} x{item.quantity}</span>
                        <span className="text-[#86868B]">${item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-[#E5E5EA]">
                    <div className="flex items-center gap-1.5">
                      {order.paymentMethod === "cash" ? (
                        <div className="flex items-center gap-1 text-[10px] text-[#86868B]">
                          <Banknote className="w-3 h-3" /> Efectivo
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-[10px] text-[#86868B]">
                          <Smartphone className="w-3 h-3" /> Transferencia
                        </div>
                      )}
                      <span className="text-[#1D1D1F] text-sm font-bold">${order.total}</span>
                    </div>
                    <div className="flex gap-1.5">
                      <button onClick={() => cancelOrder(order.id)} className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
                        <XCircle className="w-4 h-4 text-red-500" />
                      </button>
                      <button onClick={() => completeOrder(order.id)} className="px-3 h-8 bg-[#34C759] rounded-lg text-white text-xs font-semibold flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5" /> Completar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Completed Orders */}
        <div>
          <h3 className="text-[#1D1D1F] text-base font-bold mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>Historial</h3>
          <div className="space-y-2">
            {completedOrders.slice(0, 3).map((order) => (
              <div key={order.id} className="bg-white rounded-2xl p-3 flex items-center justify-between shadow-sm ring-1 ring-black/[0.04]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#34C759]/10 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-[#34C759]" />
                  </div>
                  <div>
                    <p className="text-[#1D1D1F] text-xs font-semibold">{order.id}</p>
                    <p className="text-[#86868B] text-[10px]">{order.date} · {order.items.length} productos</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[#34C759] text-sm font-bold">${order.total}</p>
                  <p className="text-[#86868B] text-[9px]">{order.paymentMethod === "cash" ? "Efectivo" : "Transferencia"}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
