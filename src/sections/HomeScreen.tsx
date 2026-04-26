import { products } from "@/types/menu";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";
import { ShoppingBag, Truck, Shield, Zap, ChevronRight, QrCode, User } from "lucide-react";

export default function HomeScreen({ onNavigate, onOpenQr }: { onNavigate: (tab: string) => void; onOpenQr: () => void }) {
  const { addItem } = useCart();
  const { setRole } = useAuth();
  const popular = products.filter((p) => p.popular);

  return (
    <div className="h-full overflow-y-auto no-scrollbar bg-[#F5F5F7]">
      {/* Hero */}
      <div className="relative h-48 bg-white rounded-b-3xl overflow-hidden shadow-sm">
        <img src="/hero-bg.jpg" alt="CloudLounge" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-center p-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[#34C759] text-[10px] font-bold tracking-widest uppercase mb-1 block">Tienda Online</span>
              <h2 className="text-[#1D1D1F] text-2xl font-bold leading-tight" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                CloudLounge
              </h2>
              <p className="text-[#86868B] text-xs mt-1 max-w-[200px]">
                Vapes, líquidos, resistencias y más
              </p>
            </div>
            <button onClick={onOpenQr} className="w-10 h-10 bg-[#34C759]/10 rounded-xl flex items-center justify-center border border-[#34C759]/20">
              <QrCode className="w-5 h-5 text-[#34C759]" />
            </button>
          </div>
        </div>
      </div>

      <div className="px-5 pt-5 pb-28 space-y-6">
        {/* Mode switch */}
        <button onClick={() => setRole("vendor")} className="w-full bg-white rounded-2xl p-4 flex items-center gap-3 shadow-sm ring-1 ring-black/[0.04] hover:shadow-md transition-shadow">
          <div className="w-10 h-10 bg-[#34C759]/10 rounded-xl flex items-center justify-center">
            <User className="w-5 h-5 text-[#34C759]" />
          </div>
          <div className="text-left flex-1">
            <h4 className="text-[#1D1D1F] text-sm font-semibold">Modo Cliente</h4>
            <p className="text-[#86868B] text-xs">Toca para cambiar a modo vendedor</p>
          </div>
          <ChevronRight className="w-4 h-4 text-[#C7C7CC]" />
        </button>

        {/* Features */}
        <div className="flex gap-2.5">
          {[
            { icon: Truck, label: "Envío gratis", sub: "+ $500" },
            { icon: Shield, label: "Garantía", sub: "30 días" },
            { icon: Zap, label: "Entrega", sub: "24-48h" },
          ].map((feat, i) => (
            <div key={i} className="flex-1 bg-white rounded-2xl p-3 flex flex-col items-center text-center gap-1 shadow-sm ring-1 ring-black/[0.04]">
              <feat.icon className="w-4 h-4 text-[#34C759]" />
              <span className="text-[#1D1D1F] text-[11px] font-semibold">{feat.label}</span>
              <span className="text-[#86868B] text-[9px]">{feat.sub}</span>
            </div>
          ))}
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-[#1D1D1F] text-base font-bold mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>Categorías</h3>
          <div className="grid grid-cols-5 gap-2">
            {[
              { name: "Vapes", img: "/products/vape-pod.jpg" },
              { name: "Líquidos", img: "/products/e-liquid.jpg" },
              { name: "Coils", img: "/products/coils.jpg" },
              { name: "Hookah", img: "/products/shisha.jpg" },
              { name: "Acces.", img: "/products/drip-tips.jpg" },
            ].map((cat) => (
              <button key={cat.name} onClick={() => onNavigate("catalog")} className="flex flex-col items-center gap-1.5">
                <div className="w-14 h-14 rounded-2xl overflow-hidden bg-white shadow-sm ring-1 ring-black/5">
                  <img src={cat.img} alt={cat.name} className="w-full h-full object-cover" />
                </div>
                <span className="text-[10px] text-[#86868B] font-medium">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Popular */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[#1D1D1F] text-base font-bold" style={{ fontFamily: 'DM Sans, sans-serif' }}>Populares</h3>
            <button onClick={() => onNavigate("catalog")} className="text-[#34C759] text-xs font-semibold flex items-center gap-0.5">
              Ver todo <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {popular.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm ring-1 ring-black/[0.04]">
                <div className="relative aspect-square">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  <button onClick={() => addItem(product)} className="absolute bottom-2 right-2 w-8 h-8 bg-[#34C759] hover:bg-[#2DB14E] rounded-full flex items-center justify-center shadow-md shadow-[#34C759]/20 transition-colors">
                    <ShoppingBag className="w-4 h-4 text-white" />
                  </button>
                </div>
                <div className="p-3">
                  <h4 className="text-[#1D1D1F] text-sm font-semibold truncate">{product.name}</h4>
                  <p className="text-[#86868B] text-[10px] line-clamp-2 mt-0.5">{product.description}</p>
                  <span className="text-[#34C759] font-bold text-sm mt-1 block">${product.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
