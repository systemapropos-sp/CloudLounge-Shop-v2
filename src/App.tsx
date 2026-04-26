import { useState } from "react";
import { Home, LayoutGrid, ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";
import HomeScreen from "@/sections/HomeScreen";
import CatalogScreen from "@/sections/CatalogScreen";
import CartScreen from "@/sections/CartScreen";
import CheckoutScreen from "@/sections/CheckoutScreen";
import VendorScreen from "@/sections/VendorScreen";
import { X, QrCode, Share2 } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [showCheckout, setShowCheckout] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const { role } = useAuth();
  const { totalItems } = useCart();

  const clientTabs = [
    { id: "home", label: "Inicio", icon: Home },
    { id: "catalog", label: "Catálogo", icon: LayoutGrid },
    { id: "cart", label: "Carrito", icon: ShoppingCart },
  ];

  const renderScreen = () => {
    if (role === "vendor") {
      return <VendorScreen onOpenQr={() => setQrOpen(true)} />;
    }
    if (showCheckout) {
      return <CheckoutScreen onBack={() => setShowCheckout(false)} />;
    }
    switch (activeTab) {
      case "home":
        return <HomeScreen onNavigate={setActiveTab} onOpenQr={() => setQrOpen(true)} />;
      case "catalog":
        return <CatalogScreen />;
      case "cart":
        return <CartScreen onCheckout={() => setShowCheckout(true)} />;
      default:
        return <HomeScreen onNavigate={setActiveTab} onOpenQr={() => setQrOpen(true)} />;
    }
  };

  return (
    <div className="h-screen w-full bg-[#F5F5F7] flex flex-col max-w-md mx-auto relative overflow-hidden shadow-2xl">
      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        {renderScreen()}
      </div>

      {/* QR Modal */}
      {qrOpen && (
        <div className="absolute inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center px-6" onClick={() => setQrOpen(false)}>
          <div className="bg-white rounded-3xl p-8 w-full max-w-[320px] flex flex-col items-center shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="w-12 h-12 bg-[#34C759]/10 rounded-full flex items-center justify-center mb-4">
              <QrCode className="w-6 h-6 text-[#34C759]" />
            </div>
            <h2 className="text-[#1D1D1F] text-xl font-bold mb-1" style={{ fontFamily: 'DM Sans, sans-serif' }}>Escanea y Ordena</h2>
            <p className="text-[#86868B] text-xs text-center mb-5">Muestra este código a tus clientes</p>
            <div className="bg-[#F5F5F7] rounded-2xl p-4">
              <img src="/qr-styled.png" alt="QR Code" className="w-48 h-48 rounded-xl" />
            </div>
            <p className="text-[#34C759] text-xs mt-3 font-medium">cloudlounge.shop</p>
            <button className="mt-5 w-full h-11 bg-[#34C759] text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2">
              <Share2 className="w-4 h-4" /> Compartir
            </button>
          </div>
          <button onClick={() => setQrOpen(false)} className="absolute top-6 right-6 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center">
            <X className="w-5 h-5 text-[#1D1D1F]" />
          </button>
        </div>
      )}

      {/* Bottom Navigation - Client only */}
      {role === "client" && !showCheckout && (
        <nav className="bg-white/90 backdrop-blur-lg border-t border-[#E5E5EA] px-6 pb-safe pt-2 shrink-0 z-30">
          <div className="flex items-center justify-around">
            {clientTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)} className="flex flex-col items-center gap-0.5 py-2 px-4 relative">
                  <div className="relative">
                    <Icon className={`w-[20px] h-[20px] transition-all duration-200 ${isActive ? "text-[#34C759]" : "text-[#C7C7CC]"}`} strokeWidth={isActive ? 2.5 : 2} />
                    {tab.id === "cart" && totalItems > 0 && (
                      <span className="absolute -top-1.5 -right-2 bg-[#34C759] text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{totalItems}</span>
                    )}
                  </div>
                  <span className={`text-[10px] font-medium transition-colors ${isActive ? "text-[#34C759]" : "text-[#C7C7CC]"}`}>{tab.label}</span>
                  {isActive && <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-5 h-[3px] bg-[#34C759] rounded-full" />}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}
