import { useState } from "react";
import { Home, LayoutGrid, ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import HomeScreen from "@/sections/HomeScreen";
import CatalogScreen from "@/sections/CatalogScreen";
import CartScreen from "@/sections/CartScreen";

const tabs = [
  { id: "home", label: "Inicio", icon: Home },
  { id: "catalog", label: "Catálogo", icon: LayoutGrid },
  { id: "cart", label: "Carrito", icon: ShoppingCart },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const { totalItems } = useCart();

  const renderScreen = () => {
    switch (activeTab) {
      case "home": return <HomeScreen onNavigate={setActiveTab} />;
      case "catalog": return <CatalogScreen />;
      case "cart": return <CartScreen />;
      default: return <HomeScreen onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="h-screen w-full bg-[#F5F5F7] flex flex-col max-w-md mx-auto relative overflow-hidden shadow-2xl">
      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        {renderScreen()}
      </div>

      {/* Bottom Navigation */}
      <nav className="bg-white/90 backdrop-blur-lg border-t border-[#E5E5EA] px-6 pb-safe pt-2 shrink-0 z-30">
        <div className="flex items-center justify-around">
          {tabs.map((tab) => {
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
    </div>
  );
}
