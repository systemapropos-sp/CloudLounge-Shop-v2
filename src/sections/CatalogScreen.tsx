import { useState } from "react";
import { products, categories } from "@/types/menu";
import { useCart } from "@/hooks/useCart";
import { Search, ShoppingBag, Minus, Plus } from "lucide-react";

export default function CatalogScreen() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const { addItem, items, updateQuantity } = useCart();

  const filtered = products
    .filter((p) => activeCategory === "all" || p.category === activeCategory)
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()));

  const getQty = (id: string) => items.find((i) => i.id === id)?.quantity || 0;

  return (
    <div className="h-full flex flex-col bg-[#F5F5F7]">
      <div className="px-5 pt-5 pb-3 bg-white shadow-sm">
        <h2 className="text-[#1D1D1F] text-xl font-bold" style={{ fontFamily: 'DM Sans, sans-serif' }}>Catálogo</h2>

        <div className="relative mt-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#86868B]" />
          <input
            type="text"
            placeholder="Buscar productos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 bg-[#F5F5F7] rounded-xl pl-10 pr-4 text-sm text-[#1D1D1F] placeholder:text-[#C7C7CC] focus:outline-none focus:ring-2 focus:ring-[#34C759]/30"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar mt-3 pb-1">
          <button onClick={() => setActiveCategory("all")} className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${activeCategory === "all" ? "bg-[#34C759] text-white shadow-sm" : "bg-[#F5F5F7] text-[#86868B]"}`}>
            Todo
          </button>
          {categories.map((cat) => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${activeCategory === cat.id ? "bg-[#34C759] text-white shadow-sm" : "bg-[#F5F5F7] text-[#86868B]"}`}>
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-28 no-scrollbar">
        <div className="grid grid-cols-2 gap-3 pt-4">
          {filtered.map((product) => {
            const qty = getQty(product.id);
            return (
              <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm ring-1 ring-black/[0.04] flex flex-col">
                <div className="relative aspect-square">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  {product.stock <= 15 && (
                    <div className="absolute top-2 left-2 bg-red-500/90 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">{product.stock} restantes</div>
                  )}
                </div>
                <div className="p-3 flex flex-col flex-1">
                  <h3 className="text-[#1D1D1F] text-sm font-semibold leading-tight">{product.name}</h3>
                  <p className="text-[#86868B] text-[10px] leading-snug line-clamp-2 mt-0.5 flex-1">{product.description}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[#34C759] font-bold text-sm">${product.price}</span>
                    {qty === 0 ? (
                      <button onClick={() => addItem(product)} className="w-8 h-8 bg-[#34C759] hover:bg-[#2DB14E] rounded-full flex items-center justify-center shadow-sm transition-colors">
                        <ShoppingBag className="w-4 h-4 text-white" />
                      </button>
                    ) : (
                      <div className="flex items-center gap-1 bg-[#F5F5F7] rounded-full px-1.5 py-1">
                        <button onClick={() => updateQuantity(product.id, qty - 1)} className="w-5 h-5 flex items-center justify-center rounded-full bg-white shadow-sm text-[#34C759]"><Minus className="w-3 h-3" /></button>
                        <span className="text-xs font-bold text-[#1D1D1F] w-3 text-center">{qty}</span>
                        <button onClick={() => updateQuantity(product.id, qty + 1)} className="w-5 h-5 flex items-center justify-center rounded-full bg-white shadow-sm text-[#34C759]"><Plus className="w-3 h-3" /></button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
